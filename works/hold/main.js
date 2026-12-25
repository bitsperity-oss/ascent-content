await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var Ty=Object.defineProperty;var Ay=(s,e)=>{for(var t in e)Ty(s,t,{get:e[t],enumerable:!0})};var rn=matchMedia("(prefers-reduced-motion: reduce)").matches,Mt=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),Be=(s,e,t)=>s+(e-s)*t,He=s=>(s=Mt(s))*s*(3-2*s),Jn=s=>(s=Mt(s))*s*s*(s*(s*6-15)+10);var Oi=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n)),Vf=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0);function Ey(){Vf>=3||(location.replace(`#gently-${Vf+1}`),location.reload())}function J0({step:s=()=>{},draw:e=()=>{},resize:t=()=>{},highest:n=2,lowest:i=.6}){let r=Math.max(i,Math.min(devicePixelRatio||1,n)*.6**Vf),a=[],o=!1,l,c=[],h=0,d,u={time:0,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){u.idle=0},during(y,M=()=>{}){return new Promise(v=>a.push({t:0,seconds:y,fn:M,done:v}))},wait:y=>u.during(y),until(y,M=1/0){return new Promise(v=>a.push({t:0,seconds:M,test:y,done:v}))},async run(y,M=1/30){for(let v=0;v<y;v+=M){x(M);for(let S=0;S<4;S++)await null}e(M)},sharpen(y=2){o=!0,r=y,f()},async start(y){f(),addEventListener("resize",f),addEventListener("webglcontextlost",Ey,{capture:!0});for(let M of["pointerdown","pointermove","keydown","wheel"])addEventListener(M,v=>(M!=="pointermove"||v.buttons||v.pointerType==="mouse")&&u.touched(),{capture:!0,passive:!0});y&&await p(y),requestAnimationFrame(g)}};function f(){u.W=innerWidth,u.H=innerHeight,u.isTall=innerWidth<innerHeight*.95,u.ratio=r,t({W:u.W,H:u.H,ratio:r})}async function p(y){let{render:M,debug:v}=y;v.checkShaderErrors=!1,y.render=(b,_)=>y.compile(b,_);try{e(0)}finally{y.render=M,y.setRenderTarget(null)}let S=performance.now()+6e3;for(;performance.now()<S&&!y.info.programs.every(b=>b.isReady());)await new Promise(b=>setTimeout(b,30))}function x(y){u.time+=y,u.idle+=y;let M=a;a=[];for(let v of M){if(v.t+=y,v.test){let S=!!v.test();S||v.t>=v.seconds?v.done(S):a.push(v);continue}v.fn(v.seconds>0?Mt(v.t/v.seconds):1,v.t),v.t>=v.seconds?v.done():a.push(v)}s(y,u.time)}function m(y){if(o||y>.4||(h+=y,c.push(y)<30&&(c.length<9||h<.8)))return;let M=c.sort((v,S)=>v-S)[c.length>>1];c=[],h=0,d&&M>d.usual*.9?(d.isAgain||r<=i?(r=d.ratio,o=!0):(d.isAgain=!0,r=Math.max(i,r*.65)),f()):M>.026&&r>i?(d={ratio:r,usual:M},r=Math.max(i,r*Mt(Math.sqrt(.018/M),.5,.85)),f()):d=void 0}function g(y){let M=l===void 0?0:(y-l)/1e3;l=y,M>0&&m(M);let v=Math.ceil(Math.min(.4,M)/.05)||1;for(let S=0;S<v;S++)x(Math.min(.4,M)/v);e(Math.min(.05,M)),requestAnimationFrame(g)}return u}var K0=[62,69,71,66],Ry=[67,69,64,62];var Cy={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},as=s=>440*2**((s-69)/12),Iy=1.8,[Hf,Py]=[1.15,.72],Ce,Oo,Q0,Uh,zo,ko,fr,Bo=!1,eg=[],ri={chord:"alone",loud:0,open:500},Gf=new Map,Lt=(s,e)=>{let t=new GainNode(Ce,{gain:s});return e&&t.connect(e),t};function Ly(s){let e=Float32Array.from({length:4097},(n,i)=>{let r=(i/2048-1)*2,a=Math.abs(r);return a<=.7?r:Math.sign(r)*(.7+.27*Math.tanh((a-.7)/.27))}),t=new WaveShaperNode(Ce,{curve:e});return t.connect(s),Lt(.5,t)}function Dy(){Ce=new AudioContext({latencyHint:"interactive"}),Oo=Lt(Bo?0:1,Ly(Ce.destination));let s=new DynamicsCompressorNode(Ce,{threshold:-14,knee:12,ratio:6,attack:.004,release:.25});s.connect(Oo),Q0=Lt(Iy,s),Uh=Lt(Hf,Oo);let e=new DynamicsCompressorNode(Ce,{threshold:-34,knee:20,ratio:3,attack:.02,release:.5});e.connect(Uh),zo=Lt(1,e);let t=Math.floor(Ce.sampleRate*4.6),n=Ce.createBuffer(2,t,Ce.sampleRate);fr=Ce.createBuffer(1,Ce.sampleRate*3,Ce.sampleRate);let i=fr.getChannelData(0);for(let o=0;o<i.length;o++)i[o]=Math.random()*2-1;for(let o of[0,1]){let l=n.getChannelData(o),c=0;for(let h=0;h<t;h++){let d=h/Ce.sampleRate;d<.018||(c+=(Math.random()*2-1-c)*(.12+.55*Math.exp(-d*1.5)),l[h]=c*Math.exp(-d*1.35)*(1-h/t))}}let r=new ConvolverNode(Ce,{buffer:n});ko=Lt(1,r),r.connect(Lt(.9,e));for(let o=0;o<7;o++){let l=Lt(0,zo);l.connect(Lt(.6,ko));let c=new BiquadFilterNode(Ce,{type:"lowpass",frequency:500,Q:.3});c.connect(l);let h=[-6,5].map((d,u)=>{let f=new OscillatorNode(Ce,{type:u?"triangle":"sawtooth",frequency:110,detune:d});return f.connect(Lt(u?.9:.42,c)),f.start(),f});eg.push({loud:l,filter:c,tones:h})}let a=new AudioBufferSourceNode(Ce,{buffer:fr,loop:!0});a.connect(new BiquadFilterNode(Ce,{type:"lowpass",frequency:650,Q:.2})).connect(Lt(.14,Oo)),a.start(),Nh(.05)}function Nh(s){if(!Ce)return;let e=Array.isArray(ri.chord)?ri.chord:Cy[ri.chord];eg.forEach((t,n)=>{let i=e[n];if(t.loud.gain.setTargetAtTime(i===void 0?0:ri.loud*.055/(1+n*.28),Ce.currentTime,s),t.filter.frequency.setTargetAtTime(ri.open,Ce.currentTime,s),i!==void 0)for(let r of t.tones)r.frequency.setTargetAtTime(as(i),Ce.currentTime,.35)})}function Ny(s,e){let t=`${s}:${e}`;if(Gf.has(t))return Gf.get(t);let n=Ce.sampleRate,i=Math.round(n/as(s)),r=Ce.createBuffer(1,n*3,n),a=r.getChannelData(0),o=0;for(let l=0;l<i;l++)a[l]=o+=(Math.random()*2-1-o)*(1-e);for(let l=i;l<a.length;l++)a[l]=(a[l-i]*.5+a[l-i+1>=0?l-i+1:0]*.5)*.9965;return Gf.set(t,r),r}var j0={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},Uy={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},Fy={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function Fo(s,e,t,n){let i=Lt(e),r=new StereoPannerNode(Ce,{pan:Math.max(-1,Math.min(1,t))});return i.connect(r),r.connect(zo),r.connect(Lt(n,ko)),i}var $e={wake(){Ce||Dy(),Ce.state!=="running"&&!document.hidden&&Ce.resume()},get isAwake(){return!!Ce&&Ce.state==="running"},get inside(){return Ce?{audio:Ce,out:Q0,dry:zo,hall:ko,noise:fr,gain:Lt}:void 0},toggle(){return Bo=!Bo,Oo?.gain.setTargetAtTime(Bo?0:1,Ce.currentTime,.08),!Bo},mood(s,{loud:e=.5,open:t=700,seconds:n=1.6}={}){ri={chord:s,loud:e,open:t},Nh(n)},duck(s=0){if(!Uh)return;let{gain:e}=Uh;e.cancelAndHoldAtTime?.(Ce.currentTime)??e.cancelScheduledValues(Ce.currentTime),s>0&&e.setTargetAtTime(Hf*Py,Ce.currentTime,.3),e.setTargetAtTime(Hf,Ce.currentTime+Math.max(0,s-.3),.9)},hush(s=.25){ri={...ri,loud:ri.loud*.45},Nh(s)},rest(){ri={...ri,loud:ri.loud*.35},Nh(2.5)},note(s,e,{loud:t=.3,pan:n=0,late:i=0,long:r=1.2,wet:a=.5,mouth:o="ah"}={}){if(!Ce||Ce.state!=="running")return;let l=Ce.currentTime+i;if(s in j0){let{partials:c,attack:h}=j0[s],d=Fo(l,t,n,a);for(let[u,f,p]of c){let x=as(e)*u;if(x>15e3)continue;let m=new OscillatorNode(Ce,{frequency:x}),g=Lt(0,d),y=p*Math.min(1.4,(440/as(e))**.35);g.gain.setValueAtTime(0,l),g.gain.linearRampToValueAtTime(f,l+h),g.gain.exponentialRampToValueAtTime(1e-4,l+h+y),m.connect(g),m.start(l),m.stop(l+h+y+.05)}}else if(s==="pluck"||s==="paper"){let c=Fo(l,t*1.5,n,a),h=new AudioBufferSourceNode(Ce,{buffer:Ny(e,s==="paper"?.82:.45)});h.connect(c),h.start(l)}else{let c=s==="voice",{waves:h,cut:d,attack:u,shake:f,air:p}=c?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:Uy[s],x=Fo(l,t*(c?1.4:1),n,a),m=Lt(0);m.gain.setValueAtTime(0,l),m.gain.linearRampToValueAtTime(1,l+u),m.gain.setValueAtTime(1,l+Math.max(u,r-.1)),m.gain.setTargetAtTime(0,l+Math.max(u,r-.1),.18);let g=new BiquadFilterNode(Ce,{type:"lowpass",frequency:d,Q:.4});if(c)for(let[M,v,S]of Fy[o])g.connect(new BiquadFilterNode(Ce,{type:"bandpass",frequency:M,Q:S})).connect(Lt(v,m));else g.connect(m);m.connect(x);let y=l+r+1.4;for(let[M,v,S]of h){let b=new OscillatorNode(Ce,{type:M,frequency:as(e)*v});if(b.connect(Lt(S,g)),f){let _=new OscillatorNode(Ce,{frequency:f}),w=Lt(0,b.detune);w.gain.setValueAtTime(0,l),w.gain.linearRampToValueAtTime(c?22:12,l+Math.min(.7,r)),_.connect(w),_.start(l),_.stop(y)}b.start(l),b.stop(y)}if(p){let M=new AudioBufferSourceNode(Ce,{buffer:fr,loop:!0});M.connect(new BiquadFilterNode(Ce,{type:"bandpass",frequency:as(e)*2,Q:4})).connect(Lt(p,m)),M.start(l),M.stop(y)}}},theme(s,{beat:e=.62,loud:t=.34,answer:n=!0,up:i=0,late:r=0,pan:a=0,wet:o=.7}={}){let l=n?[...K0,...Ry]:K0,c=l.map((h,d)=>d*e+(d>=4?e*.5:0));return l.forEach((h,d)=>$e.note(s,h+i,{loud:t,pan:a,wet:o,late:r+c[d],long:d%4===3?e*2.2:e*1.05})),r+c.at(-1)+e*2.5},air({from:s=800,to:e=s,seconds:t=.5,loud:n=.2,pan:i=0,late:r=0,q:a=.8,attack:o=.02,type:l="bandpass",wet:c=.35}={}){if(!Ce||Ce.state!=="running")return;let h=Ce.currentTime+r,d=Lt(0,Fo(h,1,i,c));d.gain.setValueAtTime(1e-4,h),d.gain.exponentialRampToValueAtTime(n,h+o),d.gain.exponentialRampToValueAtTime(1e-4,h+o+t);let u=new BiquadFilterNode(Ce,{type:l,frequency:s,Q:a});u.frequency.setValueAtTime(s,h),u.frequency.exponentialRampToValueAtTime(e,h+o+t);let f=new AudioBufferSourceNode(Ce,{buffer:fr,loop:!0});f.connect(u).connect(d),f.start(h,Math.random()*2),f.stop(h+o+t+.1)},thump({note:s=38,loud:e=.8,seconds:t=1.4,late:n=0}={}){if(!Ce||Ce.state!=="running")return;let i=Ce.currentTime+n,r=Lt(0,Fo(i,rn?e*.5:e,0,.3)),a=new OscillatorNode(Ce,{frequency:as(s)*2.4});a.frequency.setValueAtTime(as(s)*2.4,i),a.frequency.exponentialRampToValueAtTime(as(s),i+.09),r.gain.setValueAtTime(1,i),r.gain.exponentialRampToValueAtTime(1e-4,i+t),a.connect(r),a.start(i),a.stop(i+t)},bed({frequency:s=500,loud:e=0,q:t=.5,type:n="lowpass",breath:i=0,wet:r=.15,pan:a=0}={}){let o={frequency:s,loud:e,pan:a},l,c=()=>{if(l||!Ce)return;let h=new StereoPannerNode(Ce,{pan:a});h.connect(zo),h.connect(Lt(r,ko));let d=Lt(0,h),u=new BiquadFilterNode(Ce,{type:n,frequency:s,Q:t}),f=new AudioBufferSourceNode(Ce,{buffer:fr,loop:!0});if(f.connect(u).connect(d),f.start(0,Math.random()*2),i){let p=new OscillatorNode(Ce,{frequency:i}),x=Lt(1,h);d.disconnect(),d.connect(x),p.connect(Lt(.45,x.gain)),p.start()}l={level:d,filter:u,side:h}};return{set(h,d=.15){o={...o,...h},c(),l&&(l.level.gain.setTargetAtTime(o.loud,Ce.currentTime,d),l.filter.frequency.setTargetAtTime(o.frequency,Ce.currentTime,d),l.side.pan.setTargetAtTime(o.pan,Ce.currentTime,d))}}}};for(let s of["pointerdown","pointerup","keydown"])addEventListener(s,()=>$e.wake(),{capture:!0});$e.wake();document.addEventListener("visibilitychange",()=>Ce&&void(document.hidden?Ce.suspend():Ce.resume()));var Vo=Object.assign(document.createElement("div"),{id:"together-night"}),Fh=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append(Vo,Fh);var Bi=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),Wf=document.querySelector("#together-wait");function Oy(){let s=Wf;Wf=null,s&&(s.style.opacity=0,setTimeout(()=>s.remove(),500))}var os={...Bi(),light:0,turn:0};function Ns(s){os={...os,...s},Fh.style.transform=`translate(${os.x}px, ${os.y}px) rotate(${os.turn}rad) scale(${Math.max(1e-4,os.size/86)})`,Fh.style.opacity=os.light,Fh.style.visibility=os.light>.003?"visible":"hidden",Wf&&os.light>.97&&Oy()}Ns({});var tg=(s,e,t,n)=>{let i=Math.sin(t*Math.PI)*n;return{x:Be(s.x,e.x,t)+i*(e.y-s.y)*.35,y:Be(s.y,e.y,t)-i*Math.abs(e.x-s.x)*.35,size:s.size*(e.size/s.size)**t}};async function ng(s,{to:e=Bi,hold:t=1,seconds:n=1.7,bend:i=.6,stays:r=!1}={}){performance.now()>3500&&(t*=.3);let a=()=>typeof e=="function"?e():e;await s.during(.5,o=>Ns({...Bi(),light:o,turn:0,size:Bi().size*Be(.86,1,Jn(o))})),await s.during(t,o=>Ns({...Bi(),light:1,size:Bi().size*(1+Math.sin(o*Math.PI)*(rn?0:.05))})),await s.during(rn?.9:n,o=>{let l=Jn(o);Ns({...tg(Bi(),a(),rn?o<.5?0:1:l,i),light:rn?Math.abs(o*2-1):1,turn:rn?0:l*Math.PI*.5}),Vo.style.opacity=1-Jn(Mt((o-.25)/.75))}),Vo.style.opacity=0,r||await s.during(.5,o=>Ns({...a(),light:1-o}))}async function ig(s,{from:e=Bi,seconds:t=2.2,bend:n=-.5}={}){let i=typeof e=="function"?e():e;await s.during(.6,r=>Ns({...i,light:Jn(r),turn:0})),await s.during(rn?1:t,r=>{let a=Jn(r);Ns({...tg(i,Bi(),rn?r<.5?0:1:a,n),light:rn?Math.abs(r*2-1):1,turn:rn?0:a*Math.PI*.5}),Vo.style.opacity=Jn(Mt(r/.8))}),Ns({...Bi(),light:1,turn:0}),Vo.style.opacity=1}function sg(s,e,t,n){let i=new Map,r,a=0,o=(d,u)=>{let f=`voice/${d}/${u}.mp3`;return i.has(f)||i.set(f,(async()=>{let p=await fetch(f);if(!p.ok)throw new Error(`${f} is missing`);return new OfflineAudioContext(1,1,48e3).decodeAudioData(await p.arrayBuffer())})().catch(p=>console.warn(p.message))),i.get(f)},l=()=>{r?.stop(),r=void 0};async function c(d){let u=++a;l();let f=await o(t.language,d);if(u!==a||!f||!e.isAwake)return;let{audio:p,out:x,gain:m}=e.inside;r=new AudioBufferSourceNode(p,{buffer:f}),r.connect(m(.55,x)),r.start(),e.duck(f.duration)}let h=Object.assign(document.createElement("ol"),{id:"together-steps",hidden:!0});return document.body.append(h),document.getElementById("together-line").classList.add("told"),{ready:(...d)=>d.forEach(u=>{o(t.language,u)}),async tell(d,{at:u,rest:f=.25,fill:p,isShown:x=!0}={}){let m=n[t.language]?.[d];if(!m)throw new Error(`Nobody has spoken the line ${d}`);c(d),await(x?t.say(d,{seconds:m+f,at:u,fill:p}):s.wait(m+f))},steps(d,u){h.hidden=!1,h.replaceChildren(...d.map((f,p)=>{let x=Object.assign(document.createElement("li"),{textContent:t.of(f)});return p+1===u?x.setAttribute("aria-current","step"):p+1<u&&(x.className="done"),x})),requestAnimationFrame(()=>h.classList.add("shown"))},noSteps(){h.classList.remove("shown")},stop(){a++,l(),e.duck()}}}var rg={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",tap:"Tap for sound",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",tap:"Tippen f\xFCr Ton",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},pr=(s,e,t={})=>Object.assign(document.createElement(s),{id:e,...t});function ag(s,e,t,n=()=>{}){let i=pr("p","together-line");i.setAttribute("aria-live","polite");let r=pr("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(i,r);let a="en",o={...rg.en,...t.en},l,c=0,h=!0,d=()=>{r.setAttribute("aria-label",h?o.soundOff:o.soundOn),r.setAttribute("aria-pressed",String(h))},u=setInterval(()=>{!e.isAwake&&h&&!document.hidden?r.dataset.tap=o.tap:delete r.dataset.tap,e.isAwake&&clearInterval(u)},1500);r.onclick=()=>{if(r.dataset.tap)return void delete r.dataset.tap;e.wake(),h=e.toggle(),d()};function f(x){let[m]=x.map(g=>g.slice(0,2).toLowerCase()).filter(g=>t[g]);a=m??"en",o={...rg[a],...t[a]},document.documentElement.lang=a,document.title=o.title??"",l&&(i.textContent=typeof o[l]=="function"?o[l](p.fill):o[l]),d(),n(a,o)}let p={fill:{},get language(){return a},of:x=>o[x],async say(x,{seconds:m,at:g="low",fill:y={}}={}){let M=++c;if(i.classList.contains("shown")&&(i.classList.remove("shown"),await s.wait(.7),M!==c))return;if(!(x in o))throw new Error(`No line is called ${x}`);l=x,p.fill=y;let v=typeof o[x]=="function"?o[x](y):o[x];i.dataset.at=g,i.textContent=v,i.classList.add("shown");let S=m??Math.max(3.2,1.6+v.length*.062);S!==1/0&&(await s.wait(S),M===c&&(i.classList.remove("shown"),await s.wait(.6)))},hush(){c++,i.classList.remove("shown")},async end({from:x,again:m=()=>location.reload()}={}){p.hush(),e.rest?.(),await ig(s,{from:x});let g=pr("div","together-end"),y=pr("button","together-ask",{type:"button",textContent:o.truth}),M=pr("button","together-again",{type:"button",textContent:o.again,hidden:!0}),v=pr("dialog","together-truth"),S=pr("button","together-back",{type:"button",textContent:o.back}),b=Object.assign(document.createElement("h2"),{textContent:o.truth,tabIndex:-1});v.append(b,...o.truth_.map(w=>Object.assign(document.createElement("p"),{textContent:w})),S),v.setAttribute("aria-label",o.truth),g.append(y,M),document.body.append(g,v),requestAnimationFrame(()=>g.classList.add("shown"));let _=!0;y.onclick=()=>{_=!1,v.showModal(),b.focus({preventScroll:!0}),v.scrollTop=0},S.onclick=()=>v.close(),v.oncancel=w=>w.stopPropagation(),v.addEventListener("keydown",w=>w.key==="Escape"&&(w.preventDefault(),v.close())),v.onclose=()=>_=!0,M.onclick=m,await s.wait(6.5),await s.until(()=>_),p.isOver=!0,globalThis.ascent?.finished().catch(w=>console.warn(w.message)),M.hidden=!1}};for(let x of Object.values(t))x.truth_??=x.truth,delete x.truth;return globalThis.ascent?ascent.onLanguages(f):f(navigator.languages),p}var mr={en:{drawer:7.81,same:5.45,idea:2.63,stepOne:6.26,stepTwo:5.61,stepThree:6.02,goal:9.67,cost:8.4,build:4.95,take:7.35,next:5.59},de:{drawer:6.64,same:4.78,idea:2.53,stepOne:5.77,stepTwo:5.75,stepThree:5.14,goal:9.59,cost:6.58,build:5.43,take:7.02,next:5.04}};var og={en:{title:"Hold This",drawer:"Somebody puts a hundred euros into a drawer in 2002. Today they buy about forty percent less.",same:"Nobody stole anything. The notes are still there. So where did it go?",idea:"Imagine that your savings were made of ice.",stepOne:"Whenever a bank lends money, new money comes into the world. Almost every year there is more of it.",stepTwo:"But there isn\u2019t just as much more to buy. So every single euro buys a little less.",stepThree:"Two percent a year sounds like nothing. After thirty-five years, half of it has melted.",goal:"That is no accident. The European Central Bank aims for two percent a year. That is its safety margin against falling prices, which can cost jobs.",cost:"But if you save, you pay for it, unless your interest keeps up. For a house, for the children, for old age.",build:"If money kept its worth, you could save for years and know what it will buy.",take:"Economists argue about how much melting is good. But if your money keeps, you can plan for a whole life.",next:"Could there be money that nobody can simply make more of? For that, we first need a book.",s1:"More money every year",s2:"Each euro buys less",s3:"Half gone in 35 years",cues:{house:"For a house",children:"for the children",old:"for old age"},hundred:"\u20AC100",still:"still \u20AC100",buys:s=>`\u20AC100 buys ${s} loaves`,saved:"what you have saved",bank:"a bank",newMoney:"new money",coins:s=>`${s} coins`,loaves:s=>`${s} loaves`,oneCoin:"1 coin buys",aLoaf:"1 loaf",lessLoaf:"\xBE of a loaf",years:s=>s===1?"1 year":`${s} years`,left:s=>`${s} % of it left`,ecb:"European Central Bank",post:"How fast prices rise",aim:"2 % a year: the goal",zero:"0 %: they stand still",margin:"safety margin",fall:"prices fall",noInterest:"without interest",house:"half a house",children:"the children",old:"old age",all:"still all of it",book:"a book",truth:["The hundred euros are real numbers. What people in the euro area buy cost 78.63 points in January 2002 and 134.05 in November 2026 (Eurostat, all goods and services). So a hundred euros buy what 59 bought then. The loaves stand for the whole shopping basket, bread alone went its own way. The years in between are evened out.","The ice melts by a real sum: at 2 percent a year, money buys half as much after 35 years. Where the ice gives way first is worked out in 57,600 places, and the light in it is bent for every dot of the picture. The 16 coins and 12 loaves on the table are made up, so that one can count along.","This is about money in a drawer. With interest it looks different: much of the loss could be made up.","It is disputed. The European Central Bank and most economists consider a little inflation useful, because falling prices can cost jobs. Economists in the tradition of Ludwig von Mises answer that prices which fall because more is produced do no harm. And prices do not only rise because of new money, but also when energy or grain runs short.","The people, the house and the bridge are drawn. Nobody can promise that a thing which nobody can make more of also keeps its price."]},de:{title:"Halt das mal",drawer:"Jemand legt im Jahr 2002 hundert Euro in eine Schublade. Heute bekommt man daf\xFCr rund vierzig Prozent weniger.",same:"Gestohlen hat niemand etwas. Die Scheine liegen noch da. Wo ist es also hin?",idea:"Stell dir vor, dein Erspartes w\xE4re aus Eis.",stepOne:"Immer wenn eine Bank Geld verleiht, kommt neues Geld in die Welt. Fast jedes Jahr gibt es mehr davon.",stepTwo:"Aber es gibt nicht genauso viel mehr zu kaufen. Also bekommst du f\xFCr jeden einzelnen Euro ein bisschen weniger.",stepThree:"Zwei Prozent im Jahr, das klingt nach nichts. Nach f\xFCnfunddrei\xDFig Jahren ist die H\xE4lfte weggeschmolzen.",goal:"Das ist kein Versehen. Die Europ\xE4ische Zentralbank will zwei Prozent im Jahr. Das ist ihr Sicherheitsabstand zu fallenden Preisen, denn die k\xF6nnen Arbeitspl\xE4tze kosten.",cost:"Aber wer spart, bezahlt daf\xFCr, wenn die Zinsen nicht mithalten. F\xFCrs Haus, f\xFCr die Kinder, f\xFCrs Alter.",build:"W\xFCrde Geld seinen Wert behalten, k\xF6nntest du jahrelang sparen und w\xFCsstest, was du einmal daf\xFCr bekommst.",take:"Wie viel Schmelzen gut ist, dar\xFCber streiten \xD6konomen. Aber mit Geld, das bleibt, kannst du f\xFCr ein ganzes Leben planen.",next:"Kann es Geld geben, von dem niemand einfach mehr machen kann? Daf\xFCr brauchen wir erst einmal ein Buch.",s1:"Jedes Jahr mehr Geld",s2:"Jeder Euro kauft weniger",s3:"Nach 35 Jahren halb weg",cues:{house:"F\xFCrs Haus",children:"f\xFCr die Kinder",old:"f\xFCrs Alter"},hundred:"100 \u20AC",still:"immer noch 100 \u20AC",buys:s=>`100 \u20AC reichen f\xFCr ${s} Brote`,saved:"was du gespart hast",bank:"eine Bank",newMoney:"neues Geld",coins:s=>`${s} M\xFCnzen`,loaves:s=>`${s} Brote`,oneCoin:"1 M\xFCnze kauft",aLoaf:"1 Brot",lessLoaf:"\xBE Brot",years:s=>s===1?"1 Jahr":`${s} Jahre`,left:s=>`noch ${s} % davon`,ecb:"Europ\xE4ische Zentralbank",post:"So schnell steigen Preise",aim:"2 % im Jahr: das Ziel",zero:"0 %: sie bleiben gleich",margin:"Sicherheitsabstand",fall:"Preise fallen",noInterest:"ohne Zinsen",house:"ein halbes Haus",children:"die Kinder",old:"das Alter",all:"noch alles da",book:"ein Buch",truth:["Die hundert Euro sind echte Zahlen. Was man im Euroraum so kauft, stand im Januar 2002 bei 78,63 Punkten und im November 2026 bei 134,05 (Eurostat, alle Waren und Dienstleistungen). Hundert Euro reichen also noch f\xFCr das, was damals 59 gekostet hat. Die Brote stehen f\xFCr den ganzen Einkauf, beim Brot allein sieht es anders aus. Die Jahre dazwischen sind gleichm\xE4\xDFig verteilt.","Das Eis schmilzt nach einer echten Rechnung: Bei 2 Prozent im Jahr bekommt man nach 35 Jahren nur noch halb so viel f\xFCr sein Geld. Wo das Eis zuerst nachgibt, wird an 57.600 Stellen ausgerechnet, und das Licht darin wird f\xFCr jeden Bildpunkt gebrochen. Die 16 M\xFCnzen und 12 Brote auf dem Tisch sind ausgedacht, damit man mitz\xE4hlen kann.","Es geht um Geld in der Schublade. Mit Zinsen sieht es anders aus: Viel von dem Verlust lie\xDF sich damit ausgleichen.","Es ist umstritten. Die Europ\xE4ische Zentralbank und die meisten \xD6konomen halten ein wenig Inflation f\xFCr n\xFCtzlich, weil fallende Preise Arbeitspl\xE4tze kosten k\xF6nnen. \xD6konomen in der Tradition von Ludwig von Mises antworten, dass Preise nicht schaden, wenn sie fallen, weil mehr hergestellt wird. Und Preise steigen auch aus anderen Gr\xFCnden als wegen neuem Geld, zum Beispiel wenn Energie oder Getreide knapp wird.","Die Menschen, das Haus und die Br\xFCcke sind gezeichnet. Niemand kann versprechen, dass etwas, das keiner vermehren kann, auch seinen Preis beh\xE4lt."]}};function Us(s,e,t){let n=s,i=new Float32Array(57600);for(let r=0;r<e;r++)for(let a of[1,240]){i.set(n);for(let o=0;o<57600;o++){let l=0;for(let c=-t;c<=t;c++)l+=i[Math.min(57599,Math.max(0,o+c*a))];n[o]=l/(t*2+1)}}return n}var zy=s=>()=>(s=s*16807%2147483647)/2147483647;function ky(){let e=Object.assign(document.createElement("canvas"),{width:240,height:240}).getContext("2d",{willReadFrequently:!0}),t=()=>Float32Array.from({length:57600},(v=>(S,b)=>v[b*4]/255)(e.getImageData(0,0,240,240).data)),n=240/(1.5*2),i=v=>(e.setTransform(1,0,0,1,0,0),e.fillStyle="#000",e.fillRect(0,0,240,240),e.setTransform(n,0,0,n,240/2,240/2),e.fillStyle=e.strokeStyle="#fff",e.lineCap=e.lineJoin="round",v(),t()),r=(v,S)=>{e.beginPath();let b=_=>S?v[(_+v.length)%v.length]:v[Math.min(v.length-1,Math.max(0,_))];e.moveTo(...b(0));for(let _=0;_<v.length-(S?0:1);_++){let[w,I,E,L]=[b(_-1),b(_),b(_+1),b(_+2)];e.bezierCurveTo(I[0]+(E[0]-w[0])/6,I[1]+(E[1]-w[1])/6,E[0]-(L[0]-I[0])/6,E[1]-(L[1]-I[1])/6,E[0],E[1])}},a=.98,o=v=>v.map(([S,b])=>[(S+.06)*a,(b-.05)*a]),l=o([[.2,.86],[.15,.66],[.16,.54],[.31,.51],[.375,.44],[.365,.365],[.395,.325],[.372,.285],[.408,.235],[.392,.185],[.405,.155],[.482,.115],[.455,.045],[.4,-.06],[.408,-.16],[.4,-.32],[.31,-.49],[.12,-.61],[-.12,-.63],[-.34,-.52],[-.46,-.32],[-.47,-.1],[-.4,.12],[-.3,.3],[-.26,.5],[-.3,.7],[-.42,.88]]),c=o([[.33,-.47],[.12,-.61],[-.12,-.63],[-.34,-.52],[-.46,-.32],[-.48,-.1],[-.42,.1],[-.28,.2],[-.14,.12],[-.1,-.06],[.02,-.18],[.2,-.26],[.32,-.36]]),h=o([[-.44,-.22],[-.6,-.26],[-.76,-.12],[-.84,.12],[-.8,.36],[-.66,.52],[-.7,.34],[-.64,.16],[-.54,0],[-.44,-.08]]),d=v=>(r(v,!0),e.fill()),u=(v,S)=>(e.lineWidth=S,r(o(v)),e.stroke()),f=(v,S)=>{let[b,_]=[Us(v.slice(),2,1),Us(v.slice(),3,S)];return v.map((w,I)=>b[I]*(.35+.65*Math.min(1,Math.max(0,(_[I]-.45)/.5))))},p=f(i(()=>d(l)),9),x=f(i(()=>(d(c),d(h))),5),m=Us(i(()=>{for(let v=0;v<9;v++){let S=v/8;u([[.3-S*.1,-.44+S*.12],[.02-S*.12,-.55+S*.34],[-.28-S*.02,-.42+S*.34],[-.46,-.2+S*.1]],.011)}for(let v=0;v<5;v++)u([[-.48,-.17],[-.64-v*.03+.05,-.17+v*.03],[-.74+v*.02,.1+v*.02],[-.72+v*.02,.4]],.011)}),1,1),g=Us(i(()=>{u([[.2,-.02],[.27,-.045],[.34,-.02]],.022),u([[.19,-.105],[.28,-.14],[.36,-.11]],.018),u([[.372,.285],[.3,.29],[.26,.275]],.016)}),1,1),y=f(i(()=>{e.beginPath(),e.ellipse(-.08*a,.03*a,.07,.115,-.15,0,7),e.fill(),e.beginPath(),e.ellipse(.33*a,-.02*a,.045,.028,0,0,7),e.fill(),u([[-.36,.63],[-.1,.73],[.24,.66]],.1),u([[-.38,.76],[-.1,.86],[.26,.8]],.1)}),3),M=Us(i(()=>{e.lineWidth=.075,e.beginPath(),e.arc(0,0,1.045,0,7),e.stroke();for(let v=0;v<60;v++)e.beginPath(),e.arc(Math.cos(v/60*Math.PI*2)*.95,Math.sin(v/60*Math.PI*2)*.95,.024,0,7),e.fill()}),1,1);return p.map((v,S)=>.072*v+.034*x[S]-.024*m[S]-.03*g[S]+.034*y[S]+.03*M[S])}function lg(){let s=ky(),[e,t,n,i,r,a]=Array.from({length:6},()=>new Float32Array(57600)),o=[new Float32Array(57600),new Float32Array(57600)],l=zy(77),c=[0,1].map(()=>{let p=Us(Float32Array.from({length:57600},l),3,9),x=Us(Float32Array.from({length:57600},l),2,3),m=M=>{let v=M.reduce((b,_)=>b+_,0)/M.length,S=Math.sqrt(M.reduce((b,_)=>b+(_-v)**2,0)/M.length);return M.map(b=>(b-v)/S)},[g,y]=[m(p),m(x)];return g.map((M,v)=>Math.max(.25,1+M*.15+y[v]*.03))}),h=Us(Float32Array.from({length:57600},l),2,2).map((p,x,m)=>(p-.5)*6),d=1,u=0,f={top:e,bot:t,changed:0,get left(){return u/d},get low(){let p=.02;for(let x=0;x<57600;x+=3)e[x]+t[x]>0&&t[x]>p&&(p=t[x]);return p},fresh(){for(let p=0;p<240;p++)for(let x=0;x<240;x++){let m=p*240+x,[g,y]=[(x+.5)*.0125-1.5,(p+.5)*.0125-1.5],M=Math.hypot(g,y)/1.15,v=M<1?(1-M**10)**.5:-(M-1)*9;e[m]=Math.max(-.35,.235*v+(M<1?s[m]*Math.min(1,(1-M)*14):0)),t[m]=Math.max(-.35,.235*v)}r.fill(1),n.set(e),i.set(t),u=d=f.measure(),f.changed++},measure(){let p=0;for(let x=0;x<57600;x++)p+=Math.max(0,e[x]+t[x]);return p},freeze(p){for(let x=0;x<240;x++)for(let m=0;m<240;m++){let g=x*240+m,[y,M]=[Math.abs((m+.5)*.0125-1.5)/1.15,Math.abs((x+.5)*.0125-1.5)/1.15],S=(Math.sqrt(y)+Math.sqrt(M))**2*(1-p)+Math.hypot(y,M)*p,b=Math.min(1,(p*1.32-S-h[g]*.1*(1-p*.8))*5);e[g]=Math.min(n[g],b*.3),t[g]=Math.min(i[g],b*.3)}f.changed++},melt(p){let x=d*Math.max(0,p);for(let m=0;m<5&&u>x+d*4e-4;m++){a.set(r);for(let M=1;M<239;M++)for(let v=1;v<239;v++){let S=M*240+v,b=e[S]+t[S]>0?1:0;r[S]=a[S]+.22*(a[S-1]+a[S+1]+a[S-240]+a[S+240]-4*a[S])+.012*(1-a[S])-.02*b*a[S]}let g=0;for(let[M,v]of[[0,e],[1,t]]){let S=o[M];for(let b=1;b<239;b++)for(let _=1;_<239;_++){let w=b*240+_,I=v[w],[E,L,F,N]=[Math.max(0,I-v[w-1]),Math.max(0,I-v[w+1]),Math.max(0,I-v[w-240]),Math.max(0,I-v[w+240])],O=(E*E+L*L+F*F+N*N)/(.0125*.0125),V=(v[w-1]+v[w+1]+v[w-240]+v[w+240]-4*I)/(.0125*.0125),Y=O/(1+O),G=(M?.35+1*r[w]:.55)*c[M][w]*(1+2.6*Y),j=Math.min(1.6,Math.max(-.4,-V*.011/(1+O*.6)));S[w]=Math.max(0,G*Math.sqrt(1+O)*(1+j)),e[w]+t[w]>0&&(g+=S[w])}}let y=Math.min(.0045,(u-x)/Math.max(1e-6,g));for(let M=0;M<57600;M++)e[M]=Math.max(-.35,e[M]-o[0][M]*y),t[M]=Math.max(-.35,t[M]-o[1][M]*y);for(let M of[e,t]){a.set(M);for(let v=1;v<239;v++)for(let S=1;S<239;S++){let b=v*240+S,_=e[b]+t[b];_>-.25&&_<.24&&(M[b]+=.1*(1-Math.abs(_)/.25)*(a[b-1]+a[b+1]+a[b-240]+a[b+240]-4*a[b]))}}u=f.measure(),f.changed++}return u/d}};return f.fresh(),f}var H={};Ay(H,{ACESFilmicToneMapping:()=>Zd,AddEquation:()=>ir,AddOperation:()=>hm,AdditiveAnimationBlendMode:()=>af,AdditiveBlending:()=>kd,AgXToneMapping:()=>Jd,AlphaFormat:()=>sf,AlwaysCompare:()=>cf,AlwaysDepth:()=>Rr,AlwaysStencilFunc:()=>xm,AmbientLight:()=>cc,AnimationAction:()=>yc,AnimationClip:()=>er,AnimationLoader:()=>ju,AnimationMixer:()=>ud,AnimationObjectGroup:()=>hd,AnimationUtils:()=>Ku,ArcCurve:()=>Cl,ArrayCamera:()=>gc,ArrowHelper:()=>Dd,AttachedBindMode:()=>Pu,Audio:()=>vc,AudioAnalyser:()=>cd,AudioContext:()=>lo,AudioListener:()=>od,AudioLoader:()=>rd,AxesHelper:()=>Nd,BackSide:()=>Ln,BasicDepthPacking:()=>mm,BasicShadowMap:()=>Px,BatchedMesh:()=>Ml,BezierInterpolant:()=>ic,Bone:()=>Oa,BooleanKeyframeTrack:()=>Xi,Box2:()=>Mc,Box3:()=>an,Box3Helper:()=>Pd,BoxGeometry:()=>Ks,BoxHelper:()=>Id,BufferAttribute:()=>At,BufferGeometry:()=>tt,BufferGeometryLoader:()=>mc,ByteType:()=>Qd,Cache:()=>Ai,Camera:()=>Vr,CameraHelper:()=>Cd,CanvasTexture:()=>Zu,CapsuleGeometry:()=>Tl,CatmullRomCurve3:()=>Il,CineonToneMapping:()=>Yd,CircleGeometry:()=>Al,ClampToEdgeWrapping:()=>Bn,Clock:()=>xd,Color:()=>we,ColorKeyframeTrack:()=>io,ColorManagement:()=>ut,Compatibility:()=>_v,CompressedArrayTexture:()=>Xu,CompressedCubeTexture:()=>Yu,CompressedTexture:()=>Ur,CompressedTextureLoader:()=>Qu,ConeGeometry:()=>Ha,ConstantAlphaFactor:()=>om,ConstantColorFactor:()=>rm,Controls:()=>Fd,CubeCamera:()=>Gr,CubeDepthTexture:()=>ka,CubeReflectionMapping:()=>ui,CubeRefractionMapping:()=>$i,CubeTexture:()=>Js,CubeTextureLoader:()=>ed,CubicBezierCurve:()=>Wa,CubicBezierCurve3:()=>Pl,CubicInterpolant:()=>tc,CullFaceBack:()=>zd,CullFaceFront:()=>Hp,CullFaceFrontBack:()=>Ix,CullFaceNone:()=>Gp,Curve:()=>Yn,CurvePath:()=>Dl,CustomBlending:()=>qp,CustomToneMapping:()=>$d,CylinderGeometry:()=>Ga,Cylindrical:()=>_d,Data3DTexture:()=>Pr,DataArrayTexture:()=>Ir,DataTexture:()=>_n,DataTextureLoader:()=>td,DataUtils:()=>Od,DecrementStencilOp:()=>Jx,DecrementWrapStencilOp:()=>jx,DefaultLoadingManager:()=>Im,DepthFormat:()=>Ei,DepthStencilFormat:()=>Pi,DepthTexture:()=>Xn,DetachedBindMode:()=>um,DirectionalLight:()=>lc,DirectionalLightHelper:()=>Rd,DiscreteInterpolant:()=>nc,DodecahedronGeometry:()=>El,DoubleSide:()=>ti,DstAlphaFactor:()=>em,DstColorFactor:()=>nm,DynamicCopyUsage:()=>fv,DynamicDrawUsage:()=>ov,DynamicReadUsage:()=>hv,EdgesGeometry:()=>Rl,EllipseCurve:()=>Fr,EqualCompare:()=>ym,EqualDepth:()=>ll,EqualStencilFunc:()=>nv,EquirectangularReflectionMapping:()=>qr,EquirectangularRefractionMapping:()=>Xr,Euler:()=>ci,EventDispatcher:()=>qn,ExternalTexture:()=>Va,ExtrudeGeometry:()=>Ol,FileLoader:()=>hi,Float16BufferAttribute:()=>Vu,Float32BufferAttribute:()=>Re,FloatType:()=>yn,Fog:()=>ml,FogExp2:()=>pl,FramebufferTexture:()=>qu,FrontSide:()=>Ss,Frustum:()=>Wi,FrustumArray:()=>Ba,GLBufferAttribute:()=>md,GLSL1:()=>mv,GLSL3:()=>hf,GreaterCompare:()=>Mm,GreaterDepth:()=>hl,GreaterEqualCompare:()=>lf,GreaterEqualDepth:()=>cl,GreaterEqualStencilFunc:()=>av,GreaterStencilFunc:()=>sv,GridHelper:()=>Ad,Group:()=>ms,HTMLTexture:()=>$u,HalfFloatType:()=>Vn,HemisphereLight:()=>rc,HemisphereLightHelper:()=>Td,IcosahedronGeometry:()=>Bl,ImageBitmapLoader:()=>sd,ImageLoader:()=>tr,ImageUtils:()=>fl,IncrementStencilOp:()=>$x,IncrementWrapStencilOp:()=>Kx,InstancedBufferAttribute:()=>_s,InstancedBufferGeometry:()=>fc,InstancedInterleavedBuffer:()=>pc,InstancedMesh:()=>yl,Int16BufferAttribute:()=>zu,Int32BufferAttribute:()=>ku,Int8BufferAttribute:()=>Fu,IntType:()=>wc,InterleavedBuffer:()=>Nr,InterleavedBufferAttribute:()=>$s,Interpolant:()=>Ms,InterpolateBezier:()=>Lu,InterpolateDiscrete:()=>Ra,InterpolateLinear:()=>dl,InterpolateSmooth:()=>tl,InterpolationSamplingMode:()=>vv,InterpolationSamplingType:()=>xv,InvertStencilOp:()=>Qx,KeepStencilOp:()=>nl,KeyframeTrack:()=>kn,LOD:()=>xl,LatheGeometry:()=>zl,Layers:()=>Lr,LessCompare:()=>_m,LessDepth:()=>ol,LessEqualCompare:()=>of,LessEqualDepth:()=>xs,LessEqualStencilFunc:()=>iv,LessStencilFunc:()=>tv,Light:()=>Ci,LightProbe:()=>uc,LightShadow:()=>kr,Line:()=>Ri,Line3:()=>Md,LineBasicMaterial:()=>fn,LineCurve:()=>qa,LineCurve3:()=>Ll,LineDashedMaterial:()=>ec,LineLoop:()=>Sl,LineSegments:()=>ei,LinearFilter:()=>Dt,LinearInterpolant:()=>no,LinearMipMapLinearFilter:()=>Fx,LinearMipMapNearestFilter:()=>Ux,LinearMipmapLinearFilter:()=>ni,LinearMipmapNearestFilter:()=>jd,LinearSRGBColorSpace:()=>Ws,LinearToneMapping:()=>qd,LinearTransfer:()=>Ia,Loader:()=>Sn,LoaderUtils:()=>oo,LoadingManager:()=>ro,LoopOnce:()=>dm,LoopPingPong:()=>pm,LoopRepeat:()=>fm,MOUSE:()=>Rx,Material:()=>Qt,MaterialBlending:()=>Lx,MaterialLoader:()=>dc,MathUtils:()=>Rv,Matrix2:()=>yd,Matrix3:()=>je,Matrix4:()=>We,MaxEquation:()=>$p,Mesh:()=>Ot,MeshBasicMaterial:()=>Hi,MeshDepthMaterial:()=>eo,MeshDistanceMaterial:()=>to,MeshLambertMaterial:()=>jl,MeshMatcapMaterial:()=>Ql,MeshNormalMaterial:()=>Kl,MeshPhongMaterial:()=>$l,MeshPhysicalMaterial:()=>Zl,MeshStandardMaterial:()=>Qa,MeshToonMaterial:()=>Jl,MinEquation:()=>Zp,MirroredRepeatWrapping:()=>Ea,MixOperation:()=>cm,MultiplyBlending:()=>Gd,MultiplyOperation:()=>ho,NearestFilter:()=>Ct,NearestMipMapLinearFilter:()=>Nx,NearestMipMapNearestFilter:()=>Dx,NearestMipmapLinearFilter:()=>bc,NearestMipmapNearestFilter:()=>uo,NeutralToneMapping:()=>Kd,NeverCompare:()=>vm,NeverDepth:()=>al,NeverStencilFunc:()=>ev,NoBlending:()=>nr,NoColorSpace:()=>Ki,NoNormalPacking:()=>Wx,NoToneMapping:()=>Ii,NormalAnimationBlendMode:()=>rh,NormalBlending:()=>Wr,NormalGAPacking:()=>Xx,NormalRGPacking:()=>qx,NotEqualCompare:()=>Sm,NotEqualDepth:()=>ul,NotEqualStencilFunc:()=>rv,NumberKeyframeTrack:()=>Br,Object3D:()=>wt,ObjectLoader:()=>id,ObjectSpaceNormalMap:()=>gm,OctahedronGeometry:()=>Ja,OneFactor:()=>Kp,OneMinusConstantAlphaFactor:()=>lm,OneMinusConstantColorFactor:()=>am,OneMinusDstAlphaFactor:()=>tm,OneMinusDstColorFactor:()=>im,OneMinusSrcAlphaFactor:()=>Wd,OneMinusSrcColorFactor:()=>Qp,OrthographicCamera:()=>Zi,PCFShadowMap:()=>co,PCFSoftShadowMap:()=>Wp,PMREMGenerator:()=>hh,Path:()=>js,PerspectiveCamera:()=>Yt,Plane:()=>oi,PlaneGeometry:()=>qi,PlaneHelper:()=>Ld,PointLight:()=>oc,PointLightHelper:()=>wd,Points:()=>bl,PointsMaterial:()=>za,PolarGridHelper:()=>Ed,PolyhedronGeometry:()=>ys,PositionalAudio:()=>ld,PropertyBinding:()=>bt,PropertyMixer:()=>_c,QuadraticBezierCurve:()=>Xa,QuadraticBezierCurve3:()=>Ya,Quaternion:()=>dn,QuaternionKeyframeTrack:()=>zr,QuaternionLinearInterpolant:()=>sc,R11_EAC_Format:()=>Fc,RED_GREEN_RGTC2_Format:()=>_o,RED_RGTC1_Format:()=>nh,REVISION:()=>Vp,RG11_EAC_Format:()=>vo,RGBADepthPacking:()=>Vx,RGBAFormat:()=>zn,RGBAIntegerFormat:()=>Rc,RGBA_ASTC_10x10_Format:()=>Jc,RGBA_ASTC_10x5_Format:()=>Yc,RGBA_ASTC_10x6_Format:()=>Zc,RGBA_ASTC_10x8_Format:()=>$c,RGBA_ASTC_12x10_Format:()=>Kc,RGBA_ASTC_12x12_Format:()=>jc,RGBA_ASTC_4x4_Format:()=>zc,RGBA_ASTC_5x4_Format:()=>kc,RGBA_ASTC_5x5_Format:()=>Vc,RGBA_ASTC_6x5_Format:()=>Gc,RGBA_ASTC_6x6_Format:()=>Hc,RGBA_ASTC_8x5_Format:()=>Wc,RGBA_ASTC_8x6_Format:()=>qc,RGBA_ASTC_8x8_Format:()=>Xc,RGBA_BPTC_Format:()=>Qc,RGBA_ETC2_EAC_Format:()=>Uc,RGBA_PVRTC_2BPPV1_Format:()=>Lc,RGBA_PVRTC_4BPPV1_Format:()=>Pc,RGBA_S3TC_DXT1_Format:()=>mo,RGBA_S3TC_DXT3_Format:()=>go,RGBA_S3TC_DXT5_Format:()=>xo,RGBDepthPacking:()=>Gx,RGBFormat:()=>rf,RGBIntegerFormat:()=>Ox,RGB_BPTC_SIGNED_Format:()=>eh,RGB_BPTC_UNSIGNED_Format:()=>th,RGB_ETC1_Format:()=>Dc,RGB_ETC2_Format:()=>Nc,RGB_PVRTC_2BPPV1_Format:()=>Ic,RGB_PVRTC_4BPPV1_Format:()=>Cc,RGB_S3TC_DXT1_Format:()=>po,RGDepthPacking:()=>Hx,RGFormat:()=>bs,RGIntegerFormat:()=>Ec,RawShaderMaterial:()=>ja,Ray:()=>vs,Raycaster:()=>gd,RectAreaLight:()=>hc,RedFormat:()=>Zr,RedIntegerFormat:()=>fo,ReinhardToneMapping:()=>Xd,RenderObjectRefreshType:()=>yv,RenderTarget:()=>Da,RenderTarget3D:()=>dd,RepeatWrapping:()=>Hs,ReplaceStencilOp:()=>Zx,ReverseSubtractEquation:()=>Yp,RingGeometry:()=>kl,SIGNED_R11_EAC_Format:()=>Oc,SIGNED_RED_GREEN_RGTC2_Format:()=>sh,SIGNED_RED_RGTC1_Format:()=>ih,SIGNED_RG11_EAC_Format:()=>Bc,SRGBColorSpace:()=>On,SRGBTransfer:()=>St,Scene:()=>Ys,ShaderChunk:()=>it,ShaderLib:()=>Li,ShaderMaterial:()=>Mn,ShadowMaterial:()=>Yl,Shape:()=>Qs,ShapeGeometry:()=>Vl,ShapePath:()=>Ud,ShapeUtils:()=>li,ShortType:()=>ef,Skeleton:()=>_l,SkeletonHelper:()=>bd,SkinnedMesh:()=>vl,Source:()=>Du,Sphere:()=>Kt,SphereGeometry:()=>Ka,Spherical:()=>vd,SphericalHarmonics3:()=>ao,SplineCurve:()=>Za,SpotLight:()=>ac,SpotLightHelper:()=>Sd,Sprite:()=>gl,SpriteMaterial:()=>Fa,SrcAlphaFactor:()=>Hd,SrcAlphaSaturateFactor:()=>sm,SrcColorFactor:()=>jp,StaticCopyUsage:()=>dv,StaticDrawUsage:()=>ah,StaticReadUsage:()=>cv,StereoCamera:()=>ad,StreamCopyUsage:()=>pv,StreamDrawUsage:()=>lv,StreamReadUsage:()=>uv,StringKeyframeTrack:()=>Yi,SubtractEquation:()=>Xp,SubtractiveBlending:()=>Vd,TOUCH:()=>Cx,TangentSpaceNormalMap:()=>Ji,TetrahedronGeometry:()=>Gl,Texture:()=>Ht,TextureLoader:()=>nd,TextureSource:()=>Qn,TextureUtils:()=>Bd,Timer:()=>xc,TimestampQuery:()=>gv,TorusGeometry:()=>Hl,TorusKnotGeometry:()=>Wl,Triangle:()=>Zs,TriangleFanDrawMode:()=>kx,TriangleStripDrawMode:()=>zx,TrianglesDrawMode:()=>Bx,TubeGeometry:()=>ql,UVMapping:()=>Sc,Uint16BufferAttribute:()=>Na,Uint32BufferAttribute:()=>Ua,Uint8BufferAttribute:()=>Ou,Uint8ClampedBufferAttribute:()=>Bu,Uniform:()=>fd,UniformsGroup:()=>pd,UniformsLib:()=>Te,UniformsUtils:()=>Cm,UnsignedByteType:()=>bn,UnsignedInt101111Type:()=>nf,UnsignedInt248Type:()=>sr,UnsignedInt5999Type:()=>tf,UnsignedIntType:()=>wn,UnsignedShort4444Type:()=>Tc,UnsignedShort5551Type:()=>Ac,UnsignedShortType:()=>Yr,VSMShadowMap:()=>Hr,Vector2:()=>Q,Vector3:()=>C,Vector4:()=>mt,VectorKeyframeTrack:()=>so,VideoFrameTexture:()=>Wu,VideoTexture:()=>wl,WebGL3DRenderTarget:()=>Uu,WebGLArrayRenderTarget:()=>Nu,WebGLCoordinateSystem:()=>Wn,WebGLCubeRenderTarget:()=>Mo,WebGLRenderTarget:()=>jt,WebGLRenderer:()=>uh,WebGLUtils:()=>g_,WebGPUCoordinateSystem:()=>qs,WebXRController:()=>Dr,WireframeGeometry:()=>Xl,WrapAroundEnding:()=>Ca,ZeroCurvatureEnding:()=>Vs,ZeroFactor:()=>Jp,ZeroSlopeEnding:()=>Gs,ZeroStencilOp:()=>Yx,createCanvasElement:()=>bm,error:()=>Ue,getConsoleFunction:()=>wv,log:()=>La,setConsoleFunction:()=>bv,warn:()=>_e,warnOnce:()=>vn});var Vp="188",Rx={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Cx={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gp=0,zd=1,Hp=2,Ix=3,Px=0,co=1,Wp=2,Hr=3,Ss=0,Ln=1,ti=2,nr=0,Wr=1,kd=2,Vd=3,Gd=4,qp=5,Lx=6,ir=100,Xp=101,Yp=102,Zp=103,$p=104,Jp=200,Kp=201,jp=202,Qp=203,Hd=204,Wd=205,em=206,tm=207,nm=208,im=209,sm=210,rm=211,am=212,om=213,lm=214,al=0,Rr=1,ol=2,xs=3,ll=4,cl=5,hl=6,ul=7,ho=0,cm=1,hm=2,Ii=0,qd=1,Xd=2,Yd=3,Zd=4,$d=5,Jd=6,Kd=7,Pu="attached",um="detached",Sc=300,ui=301,$i=302,qr=303,Xr=304,Hs=1e3,Bn=1001,Ea=1002,Ct=1003,uo=1004,Dx=1004,bc=1005,Nx=1005,Dt=1006,jd=1007,Ux=1007,ni=1008,Fx=1008,bn=1009,Qd=1010,ef=1011,Yr=1012,wc=1013,wn=1014,yn=1015,Vn=1016,Tc=1017,Ac=1018,sr=1020,tf=35902,nf=35899,sf=1021,rf=1022,zn=1023,Ei=1026,Pi=1027,Zr=1028,fo=1029,bs=1030,Ec=1031,Ox=1032,Rc=1033,po=33776,mo=33777,go=33778,xo=33779,Cc=35840,Ic=35841,Pc=35842,Lc=35843,Dc=36196,Nc=37492,Uc=37496,Fc=37488,Oc=37489,vo=37490,Bc=37491,zc=37808,kc=37809,Vc=37810,Gc=37811,Hc=37812,Wc=37813,qc=37814,Xc=37815,Yc=37816,Zc=37817,$c=37818,Jc=37819,Kc=37820,jc=37821,Qc=36492,eh=36494,th=36495,nh=36283,ih=36284,_o=36285,sh=36286,dm=2200,fm=2201,pm=2202,Ra=2300,dl=2301,tl=2302,Lu=2303,Vs=2400,Gs=2401,Ca=2402,rh=2500,af=2501,Bx=0,zx=1,kx=2,mm=3200,Vx=3201,Gx=3202,Hx=3203,Ji=0,gm=1,Ki="",On="srgb",Ws="srgb-linear",Ia="linear",St="srgb",Wx="",qx="rg",Xx="ga",Yx=0,nl=7680,Zx=7681,$x=7682,Jx=7683,Kx=34055,jx=34056,Qx=5386,ev=512,tv=513,nv=514,iv=515,sv=516,rv=517,av=518,xm=519,vm=512,_m=513,ym=514,of=515,Mm=516,Sm=517,lf=518,cf=519,ah=35044,ov=35048,lv=35040,cv=35045,hv=35049,uv=35041,dv=35046,fv=35050,pv=35042,mv="100",hf="300 es",Wn=2e3,qs=2001,gv={COMPUTE:"compute",RENDER:"render"},xv={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},vv={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},_v={TEXTURE_COMPARE:"depthTextureCompare"},yv={NONE:0,SHARED:1,FULL:2};function Vy(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function cg(s,e){let t=s.length;for(s.push(e);t>0;){let n=t-1>>1;if(s[n]<=e)break;s[t]=s[n],t=n}s[t]=e}function hg(s){let e=s[0],t=s.pop(),n=s.length;if(n===0)return e;let i=0,r;for(;(r=2*i+1)<n&&(r+1<n&&s[r+1]<s[r]&&r++,!(s[r]>=t));)s[i]=s[r],i=r;return s[i]=t,e}var Mv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Mv.Float16Array=Float16Array);function wa(s,e){return new Mv[s](e)}function Sv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Pa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function bm(){let s=Pa("canvas");return s.style.display="block",s}var ug={},Xs=null;function bv(s){Xs=s}function wv(){return Xs}function La(...s){let e="THREE."+s.shift();Xs?Xs("log",e,...s):console.log(e,...s)}function Tv(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function _e(...s){s=Tv(s);let e="THREE."+s.shift();if(Xs)Xs("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ue(...s){s=Tv(s);let e="THREE."+s.shift();if(Xs)Xs("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function vn(...s){let e=s.join(" ");e in ug||(ug[e]=!0,_e(...s))}function Av(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ev={[al]:al,[ol]:hl,[ll]:ll,[xs]:cl,[Rr]:Rr,[hl]:ol,[ul]:ul,[cl]:xs},qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dg=1234567,Er=Math.PI/180,Cr=180/Math.PI;function di(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[s&255]+Cn[s>>8&255]+Cn[s>>16&255]+Cn[s>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function Ye(s,e,t){return Math.max(e,Math.min(t,s))}function wm(s,e){return(s%e+e)%e}function Gy(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Hy(s,e,t){return s!==e?(t-s)/(e-s):0}function il(s,e,t){return(1-t)*s+t*e}function Wy(s,e,t,n){return il(s,e,1-Math.exp(-t*n))}function qy(s,e=1){return e-Math.abs(wm(s,e*2)-e)}function Xy(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Yy(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Zy(s,e){return s+Math.floor(Math.random()*(e-s+1))}function $y(s,e){return s+Math.random()*(e-s)}function Jy(s){return s*(.5-Math.random())}function Ky(s){s!==void 0&&(dg=s);let e=dg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jy(s){return s*Er}function Qy(s){return s*Cr}function e1(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function t1(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function oh(s){return Math.pow(2,Math.floor(Math.log2(s)))}function n1(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:_e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function uf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tm(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=uf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Am(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=uf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Rv={DEG2RAD:Er,RAD2DEG:Cr,generateUUID:di,clamp:Ye,euclideanModulo:wm,mapLinear:Gy,inverseLerp:Hy,lerp:il,damp:Wy,pingpong:qy,smoothstep:Xy,smootherstep:Yy,randInt:Zy,randFloat:$y,randFloatSpread:Jy,seededRandom:Ky,degToRad:jy,radToDeg:Qy,isPowerOfTwo:e1,ceilPowerOfTwo:t1,floorPowerOfTwo:oh,setQuaternionFromProperEuler:n1,normalize:Am,denormalize:Tm},Q=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,o=Math.sin(o*y)/M,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-o*f,e[t+2]=c*p+h*f+o*u-l*d,e[t+3]=h*p-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:_e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qf.copy(this).projectOnVector(e),this.sub(qf)}reflect(e){return this.sub(qf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qf=new C,fg=new dn,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],y=i[1],M=i[4],v=i[7],S=i[2],b=i[5],_=i[8];return r[0]=a*x+o*y+l*S,r[3]=a*m+o*M+l*b,r[6]=a*g+o*v+l*_,r[1]=c*x+h*y+d*S,r[4]=c*m+h*M+d*b,r[7]=c*g+h*v+d*_,r[2]=u*x+f*y+p*S,r[5]=u*m+f*M+p*b,r[8]=u*g+f*v+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=t*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=u*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xf.makeScale(e,t)),this}rotate(e){return vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xf.makeRotation(-e)),this}translate(e,t){return vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xf=new je,pg=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mg=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i1(){let s={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(i.r=gs(i.r),i.g=gs(i.g),i.b=gs(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(i.r=Aa(i.r),i.g=Aa(i.g),i.b=Aa(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ki?Ia:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ws]:{primaries:e,whitePoint:n,transfer:Ia,toXYZ:pg,fromXYZ:mg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:e,whitePoint:n,transfer:St,toXYZ:pg,fromXYZ:mg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),s}var ut=i1();function gs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Aa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var sa,fl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{sa===void 0&&(sa=Pa("canvas")),sa.width=e.width,sa.height=e.height;let i=sa.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=sa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=gs(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gs(t[n]/255)*255):t[n]=gs(t[n]);return{data:t,width:e.width,height:e.height}}else return _e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},s1=0,Qn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Yf(i[a].image)):r.push(Yf(i[a]))}else r=Yf(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Yf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?fl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(_e("Texture: Unable to serialize Texture."),{})}var Du=class extends Qn{constructor(e=null){vn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},r1=0,Zf=new C,Ht=class s extends qn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Bn,i=Bn,r=Dt,a=ni,o=zn,l=bn,c=s.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=di(),this.name="",this.source=new Qn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zf).x}get height(){return this.source.getSize(Zf).y}get depth(){return this.source.getSize(Zf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){_e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){_e(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hs:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hs:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Sc;Ht.DEFAULT_ANISOTROPY=1;var mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ye(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(f+1)/2,S=(g+1)/2,b=(h+u)/4,_=(d+x)/4,w=(p+m)/4;return M>v&&M>S?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=b/n,r=_/n):v>S?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=b/i,r=w/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=_/r,i=w/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Da=class extends qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Ht({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Qn(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends Da{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ir=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Nu=class extends jt{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Ir(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Pr=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Uu=class extends jt{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Pr(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},We=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,d,u,f,p,x,m)}set(e,t,n,i,r,a,o,l,c,h,d,u,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ra.setFromMatrixColumn(e,0).length(),r=1/ra.setFromMatrixColumn(e,1).length(),a=1/ra.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,p=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,p=o*h,x=o*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=p*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(a1,e,o1)}lookAt(e,t,n){let i=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Fs.crossVectors(n,Kn),Fs.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Fs.crossVectors(n,Kn)),Fs.normalize(),Oh.crossVectors(Kn,Fs),i[0]=Fs.x,i[4]=Oh.x,i[8]=Kn.x,i[1]=Fs.y,i[5]=Oh.y,i[9]=Kn.y,i[2]=Fs.z,i[6]=Oh.z,i[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],M=n[7],v=n[11],S=n[15],b=i[0],_=i[4],w=i[8],I=i[12],E=i[1],L=i[5],F=i[9],N=i[13],O=i[2],V=i[6],Y=i[10],G=i[14],j=i[3],q=i[7],te=i[11],fe=i[15];return r[0]=a*b+o*E+l*O+c*j,r[4]=a*_+o*L+l*V+c*q,r[8]=a*w+o*F+l*Y+c*te,r[12]=a*I+o*N+l*G+c*fe,r[1]=h*b+d*E+u*O+f*j,r[5]=h*_+d*L+u*V+f*q,r[9]=h*w+d*F+u*Y+f*te,r[13]=h*I+d*N+u*G+f*fe,r[2]=p*b+x*E+m*O+g*j,r[6]=p*_+x*L+m*V+g*q,r[10]=p*w+x*F+m*Y+g*te,r[14]=p*I+x*N+m*G+g*fe,r[3]=y*b+M*E+v*O+S*j,r[7]=y*_+M*L+v*V+S*q,r[11]=y*w+M*F+v*Y+S*te,r[15]=y*I+M*N+v*G+S*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],y=l*f-c*u,M=o*f-c*d,v=o*u-l*d,S=a*f-c*h,b=a*u-l*h,_=a*d-o*h;return t*(x*y-m*M+g*v)-n*(p*y-m*S+g*b)+i*(p*M-x*S+g*_)-r*(p*v-x*b+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],y=t*o-n*a,M=t*l-i*a,v=t*c-r*a,S=n*l-i*o,b=n*c-r*o,_=i*c-r*l,w=h*x-d*p,I=h*m-u*p,E=h*g-f*p,L=d*m-u*x,F=d*g-f*x,N=u*g-f*m,O=y*N-M*F+v*L+S*E-b*I+_*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return e[0]=(o*N-l*F+c*L)*V,e[1]=(i*F-n*N-r*L)*V,e[2]=(x*_-m*b+g*S)*V,e[3]=(u*b-d*_-f*S)*V,e[4]=(l*E-a*N-c*I)*V,e[5]=(t*N-i*E+r*I)*V,e[6]=(m*v-p*_-g*M)*V,e[7]=(h*_-u*v+f*M)*V,e[8]=(a*F-o*E+c*w)*V,e[9]=(n*E-t*F-r*w)*V,e[10]=(p*b-x*v+g*y)*V,e[11]=(d*v-h*b-f*y)*V,e[12]=(o*I-a*L-l*w)*V,e[13]=(t*L-n*I+i*w)*V,e[14]=(x*M-p*S-m*y)*V,e[15]=(h*S-d*M+u*y)*V,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,x=a*h,m=a*d,g=o*d,y=l*c,M=l*h,v=l*d,S=n.x,b=n.y,_=n.z;return i[0]=(1-(x+g))*S,i[1]=(f+v)*S,i[2]=(p-M)*S,i[3]=0,i[4]=(f-v)*b,i[5]=(1-(u+g))*b,i[6]=(m+y)*b,i[7]=0,i[8]=(p+M)*_,i[9]=(m-y)*_,i[10]=(1-(u+x))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ra.set(i[0],i[1],i[2]).length(),o=ra.set(i[4],i[5],i[6]).length(),l=ra.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Mi.copy(this);let c=1/a,h=1/o,d=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=d,Mi.elements[9]*=d,Mi.elements[10]*=d,t.setFromRotationMatrix(Mi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=Wn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Wn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===qs)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Wn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Wn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===qs)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ra=new C,Mi=new We,a1=new C(0,0,0),o1=new C(1,1,1),Fs=new C,Oh=new C,Kn=new C,gg=new We,xg=new dn,ci=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:_e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xg.setFromEuler(this),this.setFromQuaternion(xg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},l1=0,vg=new C,aa=new dn,ls=new We,Bh=new C,Go=new C,c1=new C,h1=new dn,_g=new C(1,0,0),yg=new C(0,1,0),Mg=new C(0,0,1),Sg={type:"added"},u1={type:"removed"},oa={type:"childadded",child:null},$f={type:"childremoved",child:null},Jf=!0,Kf=!0,wt=class s extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new C,t=new ci,n=new dn,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new We},normalMatrix:{value:new je}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=Jf,this.matrixWorldAutoUpdate=Kf,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.multiply(aa),this}rotateOnWorldAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.premultiply(aa),this}rotateX(e){return this.rotateOnAxis(_g,e)}rotateY(e){return this.rotateOnAxis(yg,e)}rotateZ(e){return this.rotateOnAxis(Mg,e)}translateOnAxis(e,t){return vg.copy(e).applyQuaternion(this.quaternion),this.position.add(vg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_g,e)}translateY(e){return this.translateOnAxis(yg,e)}translateZ(e){return this.translateOnAxis(Mg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bh.copy(e):Bh.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(Go,Bh,this.up):ls.lookAt(Bh,Go,this.up),this.quaternion.setFromRotationMatrix(ls),i&&(ls.extractRotation(i.matrixWorld),aa.setFromRotationMatrix(ls),this.quaternion.premultiply(aa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sg),oa.child=e,this.dispatchEvent(oa),oa.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(u1),$f.child=e,this.dispatchEvent($f),$f.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ls.multiply(e.parent.matrixWorld)),e.applyMatrix4(ls),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sg),oa.child=e,this.dispatchEvent(oa),oa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,e,c1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,h1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kf=e}};wt.DEFAULT_UP=new C(0,1,0);var ms=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},d1={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ms,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ms,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ms,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(d1)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ms;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},gr={h:0,s:0,l:0};function jf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var we=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=On){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ut.workingColorSpace){if(e=wm(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=jf(a,r,e+1/3),this.g=jf(a,r,e),this.b=jf(a,r,e-1/3)}return ut.colorSpaceToWorking(this,i),this}setStyle(e,t=On){function n(r){r!==void 0&&parseFloat(r)<1&&_e("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:_e("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);_e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=On){let n=Cv[e.toLowerCase()];return n!==void 0?this.setHex(n,t):_e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}copyLinearToSRGB(e){return this.r=Aa(e.r),this.g=Aa(e.g),this.b=Aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=On){return ut.workingToColorSpace(In.copy(this),e),Math.round(Ye(In.r*255,0,255))*65536+Math.round(Ye(In.g*255,0,255))*256+Math.round(Ye(In.b*255,0,255))}getHexString(e=On){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(In.copy(this),t);let n=In.r,i=In.g,r=In.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=On){ut.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,i=In.b;return e!==On?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(gr),Si.s===0&&(Si.h=gr.h),gr.s===0&&(gr.h=Si.h);let n=il(Si.h,gr.h,t),i=il(Si.s,gr.s,t),r=il(Si.l,gr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new we;we.NAMES=Cv;var pl=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new we(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ml=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new we(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ys=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new C,cs=new C,Qf=new C,hs=new C,la=new C,ca=new C,bg=new C,ep=new C,tp=new C,np=new C,ip=new mt,sp=new mt,rp=new mt,Zs=class s{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),bi.subVectors(e,t),i.cross(bi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){bi.subVectors(i,t),cs.subVectors(n,t),Qf.subVectors(e,t);let a=bi.dot(bi),o=bi.dot(cs),l=bi.dot(Qf),c=cs.dot(cs),h=cs.dot(Qf),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hs.x),l.addScaledVector(a,hs.y),l.addScaledVector(o,hs.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return ip.setScalar(0),sp.setScalar(0),rp.setScalar(0),ip.fromBufferAttribute(e,t),sp.fromBufferAttribute(e,n),rp.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(ip,r.x),a.addScaledVector(sp,r.y),a.addScaledVector(rp,r.z),a}static isFrontFacing(e,t,n,i){return bi.subVectors(n,t),cs.subVectors(e,t),bi.cross(cs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),bi.cross(cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;la.subVectors(i,n),ca.subVectors(r,n),ep.subVectors(e,n);let l=la.dot(ep),c=ca.dot(ep);if(l<=0&&c<=0)return t.copy(n);tp.subVectors(e,i);let h=la.dot(tp),d=ca.dot(tp);if(h>=0&&d<=h)return t.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(la,a);np.subVectors(e,r);let f=la.dot(np),p=ca.dot(np);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ca,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return bg.subVectors(r,i),o=(d-h)/(d-h+(f-p)),t.copy(i).addScaledVector(bg,o);let g=1/(m+x+u);return a=x*g,o=u*g,t.copy(n).addScaledVector(la,a).addScaledVector(ca,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},an=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wi):wi.fromBufferAttribute(r,a),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zh.copy(n.boundingBox)),zh.applyMatrix4(e.matrixWorld),this.union(zh)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ho),kh.subVectors(this.max,Ho),ha.subVectors(e.a,Ho),ua.subVectors(e.b,Ho),da.subVectors(e.c,Ho),!ap(f1,ha,ua,da,kh)))return!1;Os.subVectors(ua,ha),Bs.subVectors(da,ua),xr.subVectors(ha,da);let t=[0,-Os.z,Os.y,0,-Bs.z,Bs.y,0,-xr.z,xr.y,Os.z,0,-Os.x,Bs.z,0,-Bs.x,xr.z,0,-xr.x,-Os.y,Os.x,0,-Bs.y,Bs.x,0,-xr.y,xr.x,0];return ap(t,ha,ua,da,kh)?(Vh.crossVectors(Os,Bs),t=[Vh.x,Vh.y,Vh.z],ap(t,ha,ua,da,kh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(us),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},us=[new C,new C,new C,new C,new C,new C,new C,new C],wi=new C,zh=new an,ha=new C,ua=new C,da=new C,Os=new C,Bs=new C,xr=new C,Ho=new C,kh=new C,Vh=new C,vr=new C,f1=[1,0,0,0,1,0,0,0,1];function ap(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){vr.fromArray(s,r);let o=i.x*Math.abs(vr.x)+i.y*Math.abs(vr.y)+i.z*Math.abs(vr.z),l=e.dot(vr),c=t.dot(vr),h=n.dot(vr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Jt=new C,Gh=new Q,p1=0,At=class extends qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ah,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=e!==void 0?uf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gh.fromBufferAttribute(this,t),Gh.applyMatrix3(e),this.setXY(t,Gh.x,Gh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Am(e,this.array)}},Fu=class extends At{constructor(e,t,n){super(new Int8Array(e),t,n)}},Ou=class extends At{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Bu=class extends At{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},zu=class extends At{constructor(e,t,n){super(new Int16Array(e),t,n)}},Na=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ku=class extends At{constructor(e,t,n){super(new Int32Array(e),t,n)}},Ua=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Vu=class extends At{constructor(e,t,n){typeof Float16Array<"u"?super(new Float16Array(e),t,n):(vn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(e),t,n)),this.isFloat16BufferAttribute=!0}},Re=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},m1=new an,Wo=new C,op=new C,Kt=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):m1.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wo.subVectors(e,this.center);let t=Wo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Wo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(op.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wo.copy(e.center).add(op)),this.expandByPoint(Wo.copy(e.center).sub(op))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},g1=0,ai=new We,lp=new wt,fa=new C,jn=new an,qo=new an,zi=new C,Hh=new C,Wh=new C,tt=class s extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vy(e)?Ua:Na)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return lp.lookAt(e),lp.updateMatrix(),this.applyMatrix4(lp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fa).negate(),this.translate(fa.x,fa.y,fa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&_e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(Hh.addVectors(this.boundingBox.min,jn.min),Wh.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(Hh),this.boundingBox.expandByPoint(Wh)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];qo.setFromBufferAttribute(o),this.morphTargetsRelative?(Hh.addVectors(jn.min,qo.min),Wh.addVectors(jn.max,qo.max),jn.expandByPoint(Hh),jn.expandByPoint(Wh)):(jn.expandByPoint(qo.min),jn.expandByPoint(qo.max))}jn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)zi.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(zi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)zi.fromBufferAttribute(o,c),l&&(fa.fromBufferAttribute(e,c),zi.add(fa)),i=Math.max(i,n.distanceToSquared(zi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new C,l[I]=new C;let h=new C,d=new C,u=new C,f=new Q,p=new Q,x=new Q,m=new C,g=new C;function y(I,E,L){c[I]=c[E]=c[L]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,L),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(F),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(F),o[I].add(m),o[E].add(m),o[L].add(m),l[I].add(g),l[E].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,E=M.length;I<E;++I){let L=M[I],F=L.start,N=L.count;for(let O=F,V=Math.min(e.count,F+N);O<V;O+=3)y(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let v=new C,S=new C,b=new C,_=new C;function w(I){b.fromBufferAttribute(i,I),_.copy(b);let E=o[I];v.copy(E),v.sub(b.multiplyScalar(b.dot(E))).normalize(),v.lengthSq()===0&&(Math.abs(_.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(_,v).normalize()),S.crossVectors(_,E);let F=S.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,F)}for(let I=0,E=n.count;I<E;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,d=new C;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zi.fromBufferAttribute(e,t),zi.normalize(),e.setXYZ(t,zi.x,zi.y,zi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new At(u,h,d)}if(this.index===null)return _e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ah,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wg(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=di()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Fn=new C,$s=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?uf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){La("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){La("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Am(e,this.data.array)}},cp=new C,x1=new C,v1=new je,oi=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=cp.subVectors(n,t).cross(x1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(cp),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||v1.getNormalMatrix(e),i=this.coplanarPoint(cp).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_1=0,Qt=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=di(),this.name="",this.type="Material",this.blending=Wr,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hd,this.blendDst=Wd,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nl,this.stencilZFail=nl,this.stencilZPass=nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){_e(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){_e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new we().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new oi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Q().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Fa=class extends Qt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pa,Xo=new C,ma=new C,ga=new C,xa=new Q,Yo=new Q,Iv=new We,qh=new C,Zo=new C,Xh=new C,Tg=new Q,hp=new Q,Ag=new Q,gl=class extends wt{constructor(e=new Fa){if(super(),this.isSprite=!0,this.type="Sprite",pa===void 0){pa=new tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Nr(t,5);pa.setIndex([0,1,2,0,2,3]),pa.setAttribute("position",new $s(n,3,0,!1)),pa.setAttribute("uv",new $s(n,2,3,!1))}this.geometry=pa,this.material=e,this.center=new Q(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ma.setFromMatrixScale(this.matrixWorld),Iv.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ga.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ma.multiplyScalar(-ga.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Yh(qh.set(-.5,-.5,0),ga,a,ma,i,r),Yh(Zo.set(.5,-.5,0),ga,a,ma,i,r),Yh(Xh.set(.5,.5,0),ga,a,ma,i,r),Tg.set(0,0),hp.set(1,0),Ag.set(1,1);let o=e.ray.intersectTriangle(qh,Zo,Xh,!1,Xo);if(o===null&&(Yh(Zo.set(-.5,.5,0),ga,a,ma,i,r),hp.set(0,1),o=e.ray.intersectTriangle(qh,Xh,Zo,!1,Xo),o===null))return;let l=e.ray.origin.distanceTo(Xo);l<e.near||l>e.far||t.push({distance:l,point:Xo.clone(),uv:Zs.getInterpolation(Xo,qh,Zo,Xh,Tg,hp,Ag,new Q),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Yh(s,e,t,n,i,r){xa.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Yo.x=r*xa.x-i*xa.y,Yo.y=i*xa.x+r*xa.y):Yo.copy(xa),s.copy(e),s.x+=Yo.x,s.y+=Yo.y,s.applyMatrix4(Iv)}var Zh=new C,Eg=new C,xl=class extends wt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Zh.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(Zh);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Zh.setFromMatrixPosition(e.matrixWorld),Eg.setFromMatrixPosition(this.matrixWorld);let n=Zh.distanceTo(Eg)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let a=t[i].distance;if(t[i].object.visible&&this.transition===!1&&(a-=a*t[i].hysteresis),n>=a)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&t[i].hysteresis>0){let a=t[i].distance,o=a*(1-Math.min(t[i].hysteresis,1));n>o&&(t[i].object.visible=!0,this._transitionProgress=(n-o)/(a-o),i++)}for(;i<r;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},ds=new C,up=new C,$h=new C,Jh=new C,vs=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){up.copy(e).add(t).multiplyScalar(.5),$h.copy(t).sub(e).normalize(),Jh.copy(this.origin).sub(up);let r=e.distanceTo(t)*.5,a=-this.direction.dot($h),o=Jh.dot(this.direction),l=-Jh.dot($h),c=Jh.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(up).addScaledVector($h,u),f}intersectSphere(e,t){if(e.radius<0)return null;ds.subVectors(e.center,this.origin);let n=ds.dot(this.direction),i=ds.dot(ds)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,y=n.y-a.y,M=n.z-a.z,v=Math.abs(l),S=Math.abs(c),b=Math.abs(h),_,w,I,E,L,F,N,O,V,Y,G,j;if(v>=S&&v>=b?(I=l,F=d,V=p,j=g,l>=0?(_=c,w=h,E=u,L=f,N=x,O=m,Y=y,G=M):(_=h,w=c,E=f,L=u,N=m,O=x,Y=M,G=y)):S>=b?(I=c,F=u,V=x,j=y,c>=0?(_=h,w=l,E=f,L=d,N=m,O=p,Y=M,G=g):(_=l,w=h,E=d,L=f,N=p,O=m,Y=g,G=M)):(I=h,F=f,V=m,j=M,h>=0?(_=l,w=c,E=d,L=u,N=p,O=x,Y=g,G=y):(_=c,w=l,E=u,L=d,N=x,O=p,Y=y,G=g)),I===0)return null;let q=_/I,te=w/I,fe=1/I,Ee=E-q*F,Qe=L-te*F,Z=N-q*V,ye=O-te*V,Pe=Y-q*j,Ve=G-te*j,Me=Pe*ye-Ve*Z,Ge=Ee*Ve-Qe*Pe,Nt=Z*Qe-ye*Ee;if(i){if(Me<0||Ge<0||Nt<0)return null}else if((Me<0||Ge<0||Nt<0)&&(Me>0||Ge>0||Nt>0))return null;let qe=Me+Ge+Nt;if(qe===0)return null;let at=fe*(Me*F+Ge*V+Nt*j);return(qe>0?at<0:at>0)?null:this.at(at/qe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hi=class extends Qt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rg=new We,_r=new vs,Kh=new Kt,Cg=new C,jh=new C,Qh=new C,eu=new C,Ig=new C,Pg=new C,Lg=new C,tu=new Q,nu=new Q,iu=new Q,dp=new mt,su=new mt,Dg=new C,ru=new C,Ot=class extends wt{constructor(e=new tt,t=new Hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){su.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(dp.fromBufferAttribute(a[c],t),o?su.addScaledVector(dp,d):su.addScaledVector(dp.sub(n),d))}n.add(su)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kh.copy(n.boundingSphere),Kh.applyMatrix4(r),_r.copy(e.ray).recast(e.near),!(Kh.containsPoint(_r.origin)===!1&&(_r.intersectSphere(Kh,Cg)===null||_r.origin.distanceToSquared(Cg)>(e.far-e.near)**2))&&(Rg.copy(r).invert(),_r.copy(e.ray).applyMatrix4(Rg),!(n.boundingBox!==null&&_r.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_r)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,S=M;v<S;v+=3){let b=o.getX(v),_=o.getX(v+1),w=o.getX(v+2);i=au(this,g,e,n,c,h,d,b,_,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);i=au(this,a,e,n,c,h,d,y,M,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,S=M;v<S;v+=3){let b=v,_=v+1,w=v+2;i=au(this,g,e,n,c,h,d,b,_,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=m,M=m+1,v=m+2;i=au(this,a,e,n,c,h,d,y,M,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function y1(s,e,t,n,i,r,a,o){let l;if(e.side===Ln?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Ss,o),l===null)return null;ru.copy(o),ru.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ru);return c<t.near||c>t.far?null:{distance:c,point:ru.clone(),object:s}}function au(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,jh),s.getVertexAttribute("position",l,Qh),s.getVertexAttribute("position",c,eu);let h=y1(s,e,t,n,jh,Qh,eu,Dg);if(h){let d=new C;Zs.getBarycoord(Dg,jh,Qh,eu,d),i&&(s.getVertexAttribute("uv",o,tu),s.getVertexAttribute("uv",l,nu),s.getVertexAttribute("uv",c,iu),h.uv=new Q().addScaledVector(tu,d.x).addScaledVector(nu,d.y).addScaledVector(iu,d.z)),r&&(s.getVertexAttribute("uv1",o,tu),s.getVertexAttribute("uv1",l,nu),s.getVertexAttribute("uv1",c,iu),h.uv1=new Q().addScaledVector(tu,d.x).addScaledVector(nu,d.y).addScaledVector(iu,d.z)),a&&(s.getVertexAttribute("normal",o,Ig),s.getVertexAttribute("normal",l,Pg),s.getVertexAttribute("normal",c,Lg),h.normal=new C().addScaledVector(Ig,d.x).addScaledVector(Pg,d.y).addScaledVector(Lg,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new C,materialIndex:0};Zs.getNormal(jh,Qh,eu,u.normal),h.face=u,h.barycoord=d}return h}var $o=new mt,Ng=new mt,Ug=new mt,Fg=new mt,Jo=new mt,ou=new C,fp=new Kt,Og=new We,pp=new vs,vl=class extends Ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Pu,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new an),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ou),this.boundingBox.expandByPoint(ou)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ou),this.boundingSphere.expandByPoint(ou)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fp.copy(this.boundingSphere),fp.applyMatrix4(i),e.ray.intersectsSphere(fp)!==!1&&(Og.copy(i).invert(),pp.copy(e.ray).applyMatrix4(Og),!(this.boundingBox!==null&&pp.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,pp)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Jo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Jo),n.x=Jo.x,n.y=Jo.y,n.z=Jo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Pu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===um?this.bindMatrixInverse.copy(this.bindMatrix).invert():_e("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Ng.fromBufferAttribute(i.attributes.skinIndex,e),Ug.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?($o.copy(t),t.set(0,0,0,0)):($o.set(t.x,t.y,t.z,1),t.set(0,0,0)),$o.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Ug.getComponent(r);if(a!==0){let o=Ng.getComponent(r);Fg.copy($o).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Fg,a)}}return t.isVector4&&(t.w=$o.w),t.applyMatrix4(this.bindMatrixInverse)}},Oa=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},_n=class extends Ht{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Ct,h=Ct,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bg=new We,M1=new We,_l=class s{constructor(e=[],t=[]){this.uuid=di(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){_e("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:M1;Bg.multiplyMatrices(o,t[r]),Bg.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new _n(t,e,e,zn,yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(_e("Skeleton: No bone found with UUID:",r),a=new Oa),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},_s=class extends At{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},va=new We,zg=new We,lu=[],kg=new an,S1=new We,Ko=new Ot,jo=new Kt,yl=class extends Ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _s(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,S1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new an),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,va),kg.copy(e.boundingBox).applyMatrix4(va),this.boundingBox.union(kg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,va),jo.copy(e.boundingSphere).applyMatrix4(va),this.boundingSphere.union(jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ko.geometry=this.geometry,Ko.material=this.material,Ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(n),e.ray.intersectsSphere(jo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,va),zg.multiplyMatrices(n,va),Ko.matrixWorld=zg,Ko.raycast(e,lu);for(let a=0,o=lu.length;a<o;a++){let l=lu[a];l.instanceId=r,l.object=this,t.push(l)}lu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new _n(new Float32Array(i*this.count),i,this.count,Zr,yn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},yr=new Kt,b1=new Q(.5,.5),cu=new C,Wi=class{constructor(e=new oi,t=new oi,n=new oi,i=new oi,r=new oi,a=new oi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],M=r[13],v=r[14],S=r[15];if(i[0].setComponents(c-a,f-h,g-p,S-y).normalize(),i[1].setComponents(c+a,f+h,g+p,S+y).normalize(),i[2].setComponents(c+o,f+d,g+x,S+M).normalize(),i[3].setComponents(c-o,f-d,g-x,S-M).normalize(),n)i[4].setComponents(l,u,m,v).normalize(),i[5].setComponents(c-l,f-u,g-m,S-v).normalize();else if(i[4].setComponents(c-l,f-u,g-m,S-v).normalize(),t===Wn)i[5].setComponents(c+l,f+u,g+m,S+v).normalize();else if(t===qs)i[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(e){yr.center.set(0,0,0);let t=b1.distanceTo(e.center);return yr.radius=.7071067811865476+t,yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(cu.x=i.normal.x>0?e.max.x:e.min.x,cu.y=i.normal.y>0?e.max.y:e.min.y,cu.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(cu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vg=new We,Ba=class s{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Vg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Wi),n[i].setFromProjectionMatrix(Vg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Wi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};function w1(s,e){return s-e}function T1(s,e){return s.z-e.z}function A1(s,e){return e.z-s.z}var Cp=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Hn=new We,E1=new we(1,1,1),R1=new Wi,C1=new Ba,hu=new an,ki=new Kt,mp=new C,Gg=new C,Hg=new C,I1=new C,gp=new Cp,Pn=new Ot,uu=[];function P1(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,s.getComponent(r,a))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function Vi(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}var Ml=class extends Ot{constructor(e,t,n=t*2,i){super(new tt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,n=t[e-1];return n===void 0&&(n=this._createIndirectTexture(),t[e-1]=n),n}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e);return new _n(t,e,e,fo,wn)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new _n(t,e,e,zn,yn);this._matricesTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new _n(t,e,e,zn,yn);n.colorSpace=ut.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),d=new At(h,l,c);t.setAttribute(r,d)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new At(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Hn),this.getBoundingBoxAt(r,hu).applyMatrix4(Hn),e.union(hu)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Hn),this.getBoundingSphereAt(r,ki).applyMatrix4(Hn),e.union(ki)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(i=hg(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Hn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(E1.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=hg(this._availableGeometryIds),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(i&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let d=t.getAttribute(h),u=n.getAttribute(h);P1(d,u,l);let f=d.itemSize;for(let p=d.count,x=c;p<x;p++){let m=l+p;for(let g=0;g<f;g++)u.setComponent(m,g,0)}u.needsUpdate=!0,u.addUpdateRange(l*f,c*f)}if(i){let h=o.indexStart,d=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let u=0;u<a.count;u++)r.setX(h+u,l+a.getX(u));for(let u=a.count,f=d;u<f;u++)r.setX(h+u,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,cg(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,cg(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:d,reservedIndexCount:u}=c,f=r.index,p=f.array,x=e-d;for(let m=h;m<h+u;m++)p[m]=p[m]+x;f.array.copyWithin(t,h,h+u),f.addUpdateRange(t,u),f.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:d}=c,u=r.attributes;for(let f in u){let p=u[f],{array:x,itemSize:m}=p;x.copyWithin(e*m,h*m,(h+d)*m),p.addUpdateRange(e*m,d*m),p.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new an,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(mp.fromBufferAttribute(o,h))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new Kt;this.getBoundingBoxAt(e,hu),hu.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let d=c;a&&(d=a.getX(d)),mp.fromBufferAttribute(o,d),l=Math.max(l,r.center.distanceToSquared(mp))}r.radius=Math.sqrt(l),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(w1);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);Vi(this._multiDrawCounts,i),Vi(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let a=new Int32Array(e),o=new Int32Array(e),l=new Int32Array(e);Vi(this._mergedDrawCounts,a),Vi(this._mergedDrawStarts,o),Vi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;let c=this._indirectTexture,h=this._matricesTexture,d=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Vi(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),Vi(h.image.data,this._matricesTexture.image.data),d&&(d.dispose(),this._initColorsTexture(),Vi(d.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new tt,this._initializeGeometry(r));let a=this.geometry;r.index&&Vi(r.index.array,a.index.array);for(let o in r.attributes)Vi(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),ki.copy(this.boundingSphere),ki.applyMatrix4(r),e.ray.intersectsSphere(ki)!==!1){Pn.material=this.material,Pn.geometry.index=a.index,Pn.geometry.attributes=a.attributes,Pn.geometry.boundingBox===null&&(Pn.geometry.boundingBox=new an),Pn.geometry.boundingSphere===null&&(Pn.geometry.boundingSphere=new Kt);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];Pn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Pn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Pn.geometry.boundingBox),this.getBoundingSphereAt(c,Pn.geometry.boundingSphere),Pn.raycast(e,uu);for(let d=0,u=uu.length;d<u;d++){let f=uu[d];f.object=this,f.batchId=o,t.push(f)}uu.length=0}Pn.material=null,Pn.geometry.index=null,Pn.geometry.attributes={},Pn.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(n=>({...n})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,n,i="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=t.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=t.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,d=this._multiDrawCounts,u=this._mergedDrawStarts,f=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,x=this._geometryInfo,m=this.perObjectFrustumCulled,g=r.image.data,y=e.isArrayCamera?C1:R1;m&&(e.isArrayCamera?y.setFromArrayCamera(e):(Hn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),y.setFromProjectionMatrix(Hn,e.coordinateSystem,e.reversedDepth)));let M=0,v=0;if(this.sortObjects){Hn.copy(this.matrixWorld).invert(),Gg.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Hn),Hg.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Hn);for(let _=0,w=c.length;_<w;_++)if(c[_].visible&&c[_].active){let I=c[_].geometryIndex;this.getMatrixAt(_,Hn),this.getBoundingSphereAt(I,ki).applyMatrix4(Hn);let E=!1;if(m&&(E=!y.intersectsSphere(ki)),!E){let L=x[I],F=I1.subVectors(ki.center,Gg).dot(Hg);gp.push(L.start,L.count,F,_)}}let S=gp.list,b=this.customSort;b===null?S.sort(n.transparent?A1:T1):b.call(this,S,e);for(let _=0,w=S.length;_<w;_++){let I=S[_],E=I.start*o*l,L=I.count*l;i==="merged"?v>0&&u[v-1]===E&&f[v-1]===L?p[v-1]++:(u[v]=E,f[v]=L,p[v]=1,v++):(h[M]=E,d[M]=L),g[M]=I.index,M++}gp.reset()}else for(let S=0,b=c.length;S<b;S++)if(c[S].visible&&c[S].active){let _=c[S].geometryIndex,w=!1;if(m&&(this.getMatrixAt(S,Hn),this.getBoundingSphereAt(_,ki).applyMatrix4(Hn),w=!y.intersectsSphere(ki)),!w){let I=x[_],E=I.start*o*l,L=I.count*l;i==="merged"?v>0&&u[v-1]===E&&f[v-1]===L?p[v-1]++:(u[v]=E,f[v]=L,p[v]=1,v++):(h[M]=E,d[M]=L),g[M]=S,M++}}r.needsUpdate=!0,this._multiDrawCount=M,this._mergedDrawCount=v,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,n,i,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(e,t,n,i,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,a)}},fn=class extends Qt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gu=new C,Hu=new C,Wg=new We,Qo=new vs,du=new Kt,xp=new C,qg=new C,Ri=class extends wt{constructor(e=new tt,t=new fn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Gu.fromBufferAttribute(t,i-1),Hu.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Gu.distanceTo(Hu);e.setAttribute("lineDistance",new Re(n,1))}else _e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),du.copy(n.boundingSphere),du.applyMatrix4(i),du.radius+=r,e.ray.intersectsSphere(du)===!1)return;Wg.copy(i).invert(),Qo.copy(e.ray).applyMatrix4(Wg);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),y=h.getX(x+1),M=fu(this,e,Qo,l,g,y,x);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=fu(this,e,Qo,l,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=fu(this,e,Qo,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=fu(this,e,Qo,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fu(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Gu.fromBufferAttribute(o,i),Hu.fromBufferAttribute(o,r),t.distanceSqToSegment(Gu,Hu,xp,qg)>n)return;xp.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(xp);if(!(c<e.near||c>e.far))return{distance:c,point:qg.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Xg=new C,Yg=new C,ei=class extends Ri{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Xg.fromBufferAttribute(t,i),Yg.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Xg.distanceTo(Yg);e.setAttribute("lineDistance",new Re(n,1))}else _e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Sl=class extends Ri{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},za=class extends Qt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zg=new We,Ip=new vs,pu=new Kt,mu=new C,bl=class extends wt{constructor(e=new tt,t=new za){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pu.copy(n.boundingSphere),pu.applyMatrix4(i),pu.radius+=r,e.ray.intersectsSphere(pu)===!1)return;Zg.copy(i).invert(),Ip.copy(e.ray).applyMatrix4(Zg);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,x=f;p<x;p++){let m=c.getX(p);mu.fromBufferAttribute(d,m),$g(mu,m,l,i,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,x=f;p<x;p++)mu.fromBufferAttribute(d,p),$g(mu,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $g(s,e,t,n,i,r,a){let o=Ip.distanceSqToPoint(s);if(o<t){let l=new C;Ip.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var wl=class extends Ht{constructor(e,t,n,i,r=Dt,a=Dt,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function d(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Wu=class extends wl{constructor(e,t,n,i,r,a,o,l){super({},e,t,n,i,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},qu=class extends Ht{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Ct,this.minFilter=Ct,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Qn(Object.assign({},e.image)),this}},Ur=class extends Ht{constructor(e=[],t,n,i,r,a,o,l,c,h,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Xu=class extends Ur{constructor(e,t,n,i,r,a){super(e,t,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Bn,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Yu=class extends Ur{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,ui),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Js=class extends Ht{constructor(e=[],t=ui,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zu=class extends Ht{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$u=class extends Ht{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=e?e.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},Xn=class extends Ht{constructor(e,t,n=wn,i,r,a,o=Ct,l=Ct,c,h=Ei,d=1){if(h!==Ei&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ka=class extends Xn{constructor(e,t=wn,n=ui,i,r,a=Ct,o=Ct,l,c=Ei){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Va=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ks=class s extends tt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(d,2));function p(x,m,g,y,M,v,S,b,_,w,I){let E=v/_,L=S/w,F=v/2,N=S/2,O=b/2,V=_+1,Y=w+1,G=0,j=0,q=new C;for(let te=0;te<Y;te++){let fe=te*L-N;for(let Ee=0;Ee<V;Ee++){let Qe=Ee*E-F;q[x]=Qe*y,q[m]=fe*M,q[g]=O,c.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[g]=b>0?1:-1,h.push(q.x,q.y,q.z),d.push(Ee/_),d.push(1-te/w),G+=1}}for(let te=0;te<w;te++)for(let fe=0;fe<_;fe++){let Ee=u+fe+V*te,Qe=u+fe+V*(te+1),Z=u+(fe+1)+V*(te+1),ye=u+(fe+1)+V*te;l.push(Ee,Qe,ye),l.push(Qe,Z,ye),j+=6}o.addGroup(f,j,I),f+=j,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Tl=class s extends tt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,p=n*2+r,x=i+1,m=new C,g=new C;for(let y=0;y<=p;y++){let M=0,v=0,S=0,b=0;if(y<=n){let I=y/n,E=I*Math.PI/2;v=-h-e*Math.cos(E),S=e*Math.sin(E),b=-e*Math.cos(E),M=I*d}else if(y<=n+r){let I=(y-n)/r;v=-h+I*t,S=e,b=0,M=d+I*u}else{let I=(y-n-r)/n,E=I*Math.PI/2;v=h+e*Math.sin(E),S=e*Math.cos(E),b=e*Math.sin(E),M=d+u+I*d}let _=Math.max(0,Math.min(1,M/f)),w=0;y===0?w=-.5/i:y===p&&(w=.5/i);for(let I=0;I<=i;I++){let E=I/i,L=E*Math.PI*2,F=Math.sin(L),N=Math.cos(L);g.x=-S*N,g.y=v,g.z=S*F,o.push(g.x,g.y,g.z),m.set(-S*N,b,S*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+w,_)}if(y>0){let I=(y-1)*x;for(let E=0;E<i;E++){let L=I+E,F=I+E+1,N=y*x+E,O=y*x+E+1;a.push(L,F,N),a.push(F,O,N)}}}this.setIndex(a),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Al=class s extends tt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new C,h=new Q;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ga=class s extends tt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],m=n/2,g=0;y(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Re(d,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(f,2));function y(){let v=new C,S=new C,b=0,_=(t-e)/n;for(let w=0;w<=r;w++){let I=[],E=w/r,L=E*(t-e)+e;for(let F=0;F<=i;F++){let N=F/i,O=N*l+o,V=Math.sin(O),Y=Math.cos(O);S.x=L*V,S.y=-E*n+m,S.z=L*Y,d.push(S.x,S.y,S.z),v.set(V,_,Y).normalize(),u.push(v.x,v.y,v.z),f.push(N,1-E),I.push(p++)}x.push(I)}for(let w=0;w<i;w++)for(let I=0;I<r;I++){let E=x[I][w],L=x[I+1][w],F=x[I+1][w+1],N=x[I][w+1];(e>0||I!==0)&&(h.push(E,L,N),b+=3),(t>0||I!==r-1)&&(h.push(L,F,N),b+=3)}c.addGroup(g,b,0),g+=b}function M(v){let S=p,b=new Q,_=new C,w=0,I=v===!0?e:t,E=v===!0?1:-1;for(let F=1;F<=i;F++)d.push(0,m*E,0),u.push(0,E,0),f.push(.5,.5),p++;let L=p;for(let F=0;F<=i;F++){let O=F/i*l+o,V=Math.cos(O),Y=Math.sin(O);_.x=I*Y,_.y=m*E,_.z=I*V,d.push(_.x,_.y,_.z),u.push(0,E,0),b.x=V*.5+.5,b.y=Y*.5*E+.5,f.push(b.x,b.y),p++}for(let F=0;F<i;F++){let N=S+F,O=L+F;v===!0?h.push(O,O+1,N):h.push(O+1,O,N),w+=3}c.addGroup(g,w,v===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ha=class s extends Ga{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ys=class s extends tt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new C,v=new C,S=new C;for(let b=0;b<t.length;b+=3)f(t[b+0],M),f(t[b+1],v),f(t[b+2],S),l(M,v,S,y)}function l(y,M,v,S){let b=S+1,_=[];for(let w=0;w<=b;w++){_[w]=[];let I=y.clone().lerp(v,w/b),E=M.clone().lerp(v,w/b),L=b-w;for(let F=0;F<=L;F++)F===0&&w===b?_[w][F]=I:_[w][F]=I.clone().lerp(E,F/L)}for(let w=0;w<b;w++)for(let I=0;I<2*(b-w)-1;I++){let E=Math.floor(I/2);I%2===0?(u(_[w][E+1]),u(_[w+1][E]),u(_[w][E])):(u(_[w][E+1]),u(_[w+1][E+1]),u(_[w+1][E]))}}function c(y){let M=new C;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let y=new C;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=m(y)/2/Math.PI+.5,S=g(y)/Math.PI+.5;a.push(v,1-S)}p(),d()}function d(){for(let y=0;y<a.length;y+=6){let M=a[y+0],v=a[y+2],S=a[y+4],b=Math.max(M,v,S),_=Math.min(M,v,S);b>.9&&_<.1&&(M<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,M){let v=y*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function p(){let y=new C,M=new C,v=new C,S=new C,b=new Q,_=new Q,w=new Q;for(let I=0,E=0;I<r.length;I+=9,E+=6){y.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),v.set(r[I+6],r[I+7],r[I+8]),b.set(a[E+0],a[E+1]),_.set(a[E+2],a[E+3]),w.set(a[E+4],a[E+5]),S.copy(y).add(M).add(v).divideScalar(3);let L=m(S);x(b,E+0,y,L),x(_,E+2,M,L),x(w,E+4,v,L)}}function x(y,M,v,S){S<0&&y.x===1&&(a[M]=y.x-1),v.x===0&&v.z===0&&(a[M]=S/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},El=class s extends ys{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},gu=new C,xu=new C,vp=new C,vu=new Zs,Rl=class extends tt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Er*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:x,b:m,c:g}=vu;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),vu.getNormal(vp),d[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,d[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,d[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let y=0;y<3;y++){let M=(y+1)%3,v=d[y],S=d[M],b=vu[h[y]],_=vu[h[M]],w=`${v}_${S}`,I=`${S}_${v}`,E=u.get(I);E?(vp.dot(E.normal)<=r&&(f.push(b.x,b.y,b.z),f.push(_.x,_.y,_.z)),u.set(I,null)):u.has(w)||u.set(w,{index0:c[y],index1:c[M],normal:vp.clone()})}}for(let p of u.values())if(p){let{index0:x,index1:m}=p;gu.fromBufferAttribute(o,x),xu.fromBufferAttribute(o,m),f.push(gu.x,gu.y,gu.z),f.push(xu.x,xu.y,xu.z)}this.setAttribute("position",new Re(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){_e("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new Q:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,i=[],r=[],a=[],o=new C,l=new We;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ye(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Ye(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Fr=class extends Yn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Q){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Cl=class extends Fr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Em(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,i(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Jg=new C,Kg=new C,_p=new Em,yp=new Em,Mp=new Em,Il=class extends Yn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Kg.subVectors(i[0],i[1]).add(i[0]),c=Kg);let d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Jg.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Jg),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),_p.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,m),yp.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,m),Mp.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(_p.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),yp.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Mp.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(_p.calc(l),yp.calc(l),Mp.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jg(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function L1(s,e){let t=1-s;return t*t*e}function D1(s,e){return 2*(1-s)*s*e}function N1(s,e){return s*s*e}function sl(s,e,t,n){return L1(s,e)+D1(s,t)+N1(s,n)}function U1(s,e){let t=1-s;return t*t*t*e}function F1(s,e){let t=1-s;return 3*t*t*s*e}function O1(s,e){return 3*(1-s)*s*s*e}function B1(s,e){return s*s*s*e}function rl(s,e,t,n,i){return U1(s,e)+F1(s,t)+O1(s,n)+B1(s,i)}var Wa=class extends Yn{constructor(e=new Q,t=new Q,n=new Q,i=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Q){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(rl(e,i.x,r.x,a.x,o.x),rl(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pl=class extends Yn{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(rl(e,i.x,r.x,a.x,o.x),rl(e,i.y,r.y,a.y,o.y),rl(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qa=class extends Yn{constructor(e=new Q,t=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends Yn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends Yn{constructor(e=new Q,t=new Q,n=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Q){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(sl(e,i.x,r.x,a.x),sl(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends Yn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(sl(e,i.x,r.x,a.x),sl(e,i.y,r.y,a.y),sl(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Q){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(jg(o,l.x,c.x,h.x,d.x),jg(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Q().fromArray(i))}return this}},Ju=Object.freeze({__proto__:null,ArcCurve:Cl,CatmullRomCurve3:Il,CubicBezierCurve:Wa,CubicBezierCurve3:Pl,EllipseCurve:Fr,LineCurve:qa,LineCurve3:Ll,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:Ya,SplineCurve:Za}),Dl=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ju[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ju[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},js=class extends Dl{constructor(e){super(),this.type="Path",this.currentPoint=new Q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new qa(this.currentPoint.clone(),new Q(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Xa(this.currentPoint.clone(),new Q(e,t),new Q(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Wa(this.currentPoint.clone(),new Q(e,t),new Q(n,i),new Q(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Za(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new Fr(e,t,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qs=class extends js{constructor(e){super(e),this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new js().fromJSON(i))}return this}};function z1(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Pv(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=W1(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,d=l;for(let u=t;u<i;u+=t){let f=s[u],p=s[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Nl(r,a,t,o,l,c,0),a}function Pv(s,e,t,n,i){let r;if(i===tM(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Qg(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Qg(a/n|0,s[a],s[a+1],r);return r&&$a(r,r.next)&&(Fl(r),r=r.next),r}function Or(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&($a(t,t.next)||zt(t.prev,t,t.next)===0)){if(Fl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Nl(s,e,t,n,i,r,a){if(!s)return;!a&&r&&$1(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?V1(s,n,i,r):k1(s)){e.push(l.i,s.i,c.i),Fl(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=G1(Or(s),e),Nl(s,e,t,n,i,r,2)):a===2&&H1(s,e,t,n,i,r):Nl(Or(s),e,t,n,i,r,1);break}}}function k1(s){let e=s.prev,t=s,n=s.next;if(zt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),d=Math.min(o,l,c),u=Math.max(i,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&el(i,o,r,l,a,c,p.x,p.y)&&zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function V1(s,e,t,n){let i=s.prev,r=s,a=s.next;if(zt(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),x=Math.max(o,l,c),m=Math.max(h,d,u),g=Pp(f,p,e,t,n),y=Pp(x,m,e,t,n),M=s.prevZ,v=s.nextZ;for(;M&&M.z>=g&&v&&v.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&el(o,h,l,d,c,u,M.x,M.y)&&zt(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==a&&el(o,h,l,d,c,u,v.x,v.y)&&zt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&el(o,h,l,d,c,u,M.x,M.y)&&zt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==a&&el(o,h,l,d,c,u,v.x,v.y)&&zt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function G1(s,e){let t=s;do{let n=t.prev,i=t.next.next;!$a(n,i)&&Dv(n,t,t.next,i)&&Ul(n,i)&&Ul(i,n)&&(e.push(n.i,t.i,i.i),Fl(t),Fl(t.next),t=s=i),t=t.next}while(t!==s);return Or(t)}function H1(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&j1(a,o)){let l=Nv(a,o);a=Or(a,a.next),l=Or(l,l.next),Nl(a,e,t,n,i,r,0),Nl(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function W1(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=Pv(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(K1(c))}i.sort(q1);for(let r=0;r<i.length;r++)t=X1(i[r],t);return t}function q1(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function X1(s,e){let t=Y1(s,e);if(!t)return e;let n=Nv(t,s);return Or(n,n.next),Or(t,t.next)}function Y1(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if($a(s,t))return t;do{if($a(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Lv(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);Ul(t,s)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Z1(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Z1(s,e){return zt(s.prev,s,e.prev)<0&&zt(e.next,s,s.next)<0}function $1(s,e,t,n){let i=s;do i.z===0&&(i.z=Pp(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,J1(i)}function J1(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function Pp(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function K1(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Lv(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function el(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Lv(s,e,t,n,i,r,a,o)}function j1(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Q1(s,e)&&(Ul(s,e)&&Ul(e,s)&&eM(s,e)&&(zt(s.prev,s,e.prev)||zt(s,e.prev,e))||$a(s,e)&&zt(s.prev,s,s.next)>0&&zt(e.prev,e,e.next)>0)}function zt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function $a(s,e){return s.x===e.x&&s.y===e.y}function Dv(s,e,t,n){let i=yu(zt(s,e,t)),r=yu(zt(s,e,n)),a=yu(zt(t,n,s)),o=yu(zt(t,n,e));return!!(i!==r&&a!==o||i===0&&_u(s,t,e)||r===0&&_u(s,n,e)||a===0&&_u(t,s,n)||o===0&&_u(t,e,n))}function _u(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function yu(s){return s>0?1:s<0?-1:0}function Q1(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Dv(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ul(s,e){return zt(s.prev,s,s.next)<0?zt(s,e,s.next)>=0&&zt(s,s.prev,e)>=0:zt(s,e,s.prev)<0||zt(s,s.next,e)<0}function eM(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Nv(s,e){let t=Lp(s.i,s.x,s.y),n=Lp(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Qg(s,e,t,n){let i=Lp(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Fl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Lp(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tM(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Dp=class{static triangulate(e,t,n=2){return z1(e,t,n)}},li=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];ex(e),tx(n,e);let a=e.length;t.forEach(ex);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,tx(n,t[l]);let o=Dp.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ex(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function tx(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Ol=class s extends tt{constructor(e=new Qs([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Re(i,3)),this.setAttribute("uv",new Re(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:nM,M,v=!1,S,b,_,w;if(g){M=g.getSpacedPoints(h),v=!0,u=!1;let ee=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,ee),b=new C,_=new C,w=new C}u||(m=0,f=0,p=0,x=0);let I=o.extractPoints(c),E=I.shape,L=I.holes;!li.isClockWise(E)&&(E=E.reverse());for(let ee=0,ue=L.length;ee<ue;ee++){let oe=L[ee];li.isClockWise(oe)&&(L[ee]=oe.reverse())}function N(ee){let oe=10000000000000001e-36,Ie=ee[0];for(let xe=1;xe<=ee.length;xe++){let et=xe%ee.length,ze=ee[et],lt=ze.x-Ie.x,ft=ze.y-Ie.y,_t=lt*lt+ft*ft,U=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(Ie.x),Math.abs(Ie.y)),Zt=oe*U*U;if(_t<=Zt){ee.splice(et,1),xe--;continue}Ie=ze}}N(E),L.forEach(N);let O=L.length,V=E;for(let ee=0;ee<O;ee++){let ue=L[ee];E=E.concat(ue)}function Y(ee,ue,oe){return ue||Ue("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(ue,oe)}let G=E.length;function j(ee,ue,oe){let Ie,xe,et,ze=ee.x-ue.x,lt=ee.y-ue.y,ft=oe.x-ee.x,_t=oe.y-ee.y,U=ze*ze+lt*lt,Zt=ze*_t-lt*ft;if(Math.abs(Zt)>Number.EPSILON){let ct=Math.sqrt(U),Et=Math.sqrt(ft*ft+_t*_t),ce=ue.x-lt/ct,kt=ue.y+ze/ct,Xe=oe.x-_t/Et,Ke=oe.y+ft/Et,R=((Xe-ce)*_t-(Ke-kt)*ft)/(ze*_t-lt*ft);Ie=ce+ze*R-ee.x,xe=kt+lt*R-ee.y;let T=Ie*Ie+xe*xe;if(T<=2)return new Q(Ie,xe);et=Math.sqrt(T/2)}else{let ct=!1;ze>Number.EPSILON?ft>Number.EPSILON&&(ct=!0):ze<-Number.EPSILON?ft<-Number.EPSILON&&(ct=!0):Math.sign(lt)===Math.sign(_t)&&(ct=!0),ct?(Ie=-lt,xe=ze,et=Math.sqrt(U)):(Ie=ze,xe=lt,et=Math.sqrt(U/2))}return new Q(Ie/et,xe/et)}let q=[];for(let ee=0,ue=V.length,oe=ue-1,Ie=ee+1;ee<ue;ee++,oe++,Ie++)oe===ue&&(oe=0),Ie===ue&&(Ie=0),q[ee]=j(V[ee],V[oe],V[Ie]);let te=[],fe,Ee=q.concat();for(let ee=0,ue=O;ee<ue;ee++){let oe=L[ee];fe=[];for(let Ie=0,xe=oe.length,et=xe-1,ze=Ie+1;Ie<xe;Ie++,et++,ze++)et===xe&&(et=0),ze===xe&&(ze=0),fe[Ie]=j(oe[Ie],oe[et],oe[ze]);te.push(fe),Ee=Ee.concat(fe)}let Qe;if(m===0)Qe=li.triangulateShape(V,L);else{let ee=[],ue=[];for(let oe=0;oe<m;oe++){let Ie=oe/m,xe=f*Math.cos(Ie*Math.PI/2),et=p*Math.sin(Ie*Math.PI/2)+x;for(let ze=0,lt=V.length;ze<lt;ze++){let ft=Y(V[ze],q[ze],et);Ge(ft.x,ft.y,-xe),Ie===0&&ee.push(ft)}for(let ze=0,lt=O;ze<lt;ze++){let ft=L[ze];fe=te[ze];let _t=[];for(let U=0,Zt=ft.length;U<Zt;U++){let ct=Y(ft[U],fe[U],et);Ge(ct.x,ct.y,-xe),Ie===0&&_t.push(ct)}Ie===0&&ue.push(_t)}}Qe=li.triangulateShape(ee,ue)}let Z=Qe.length,ye=p+x;for(let ee=0;ee<G;ee++){let ue=u?Y(E[ee],Ee[ee],ye):E[ee];v?(_.copy(S.normals[0]).multiplyScalar(ue.x),b.copy(S.binormals[0]).multiplyScalar(ue.y),w.copy(M[0]).add(_).add(b),Ge(w.x,w.y,w.z)):Ge(ue.x,ue.y,0)}for(let ee=1;ee<=h;ee++)for(let ue=0;ue<G;ue++){let oe=u?Y(E[ue],Ee[ue],ye):E[ue];v?(_.copy(S.normals[ee]).multiplyScalar(oe.x),b.copy(S.binormals[ee]).multiplyScalar(oe.y),w.copy(M[ee]).add(_).add(b),Ge(w.x,w.y,w.z)):Ge(oe.x,oe.y,d/h*ee)}for(let ee=m-1;ee>=0;ee--){let ue=ee/m,oe=f*Math.cos(ue*Math.PI/2),Ie=p*Math.sin(ue*Math.PI/2)+x;for(let xe=0,et=V.length;xe<et;xe++){let ze=Y(V[xe],q[xe],Ie);Ge(ze.x,ze.y,d+oe)}for(let xe=0,et=L.length;xe<et;xe++){let ze=L[xe];fe=te[xe];for(let lt=0,ft=ze.length;lt<ft;lt++){let _t=Y(ze[lt],fe[lt],Ie);v?Ge(_t.x,_t.y+M[h-1].y,M[h-1].x+oe):Ge(_t.x,_t.y,d+oe)}}}Pe(),Ve();function Pe(){let ee=i.length/3;if(u){let ue=0,oe=G*ue;for(let Ie=0;Ie<Z;Ie++){let xe=Qe[Ie];Nt(xe[2]+oe,xe[1]+oe,xe[0]+oe)}ue=h+m*2,oe=G*ue;for(let Ie=0;Ie<Z;Ie++){let xe=Qe[Ie];Nt(xe[0]+oe,xe[1]+oe,xe[2]+oe)}}else{for(let ue=0;ue<Z;ue++){let oe=Qe[ue];Nt(oe[2],oe[1],oe[0])}for(let ue=0;ue<Z;ue++){let oe=Qe[ue];Nt(oe[0]+G*h,oe[1]+G*h,oe[2]+G*h)}}n.addGroup(ee,i.length/3-ee,0)}function Ve(){let ee=i.length/3,ue=0;Me(V,ue),ue+=V.length;for(let oe=0,Ie=L.length;oe<Ie;oe++){let xe=L[oe];Me(xe,ue),ue+=xe.length}n.addGroup(ee,i.length/3-ee,1)}function Me(ee,ue){let oe=ee.length;for(;--oe>=0;){let Ie=oe,xe=oe-1;xe<0&&(xe=ee.length-1);for(let et=0,ze=h+m*2;et<ze;et++){let lt=G*et,ft=G*(et+1),_t=ue+Ie+lt,U=ue+xe+lt,Zt=ue+xe+ft,ct=ue+Ie+ft;qe(_t,U,Zt,ct)}}}function Ge(ee,ue,oe){l.push(ee),l.push(ue),l.push(oe)}function Nt(ee,ue,oe){at(ee),at(ue),at(oe);let Ie=i.length/3,xe=y.generateTopUV(n,i,Ie-3,Ie-2,Ie-1);gt(xe[0]),gt(xe[1]),gt(xe[2])}function qe(ee,ue,oe,Ie){at(ee),at(ue),at(Ie),at(ue),at(oe),at(Ie);let xe=i.length/3,et=y.generateSideWallUV(n,i,xe-6,xe-3,xe-2,xe-1);gt(et[0]),gt(et[1]),gt(et[3]),gt(et[1]),gt(et[2]),gt(et[3])}function at(ee){i.push(l[ee*3+0]),i.push(l[ee*3+1]),i.push(l[ee*3+2])}function gt(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return iM(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ju[i.type]().fromJSON(i)),new s(n,e.options)}},nM={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new Q(r,a),new Q(o,l),new Q(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[i*3],f=e[i*3+1],p=e[i*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Q(a,1-l),new Q(c,1-d),new Q(u,1-p),new Q(x,1-g)]:[new Q(o,1-l),new Q(h,1-d),new Q(f,1-p),new Q(m,1-g)]}};function iM(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Bl=class s extends ys{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},zl=class s extends tt{constructor(e=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ye(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new C,u=new Q,f=new C,p=new C,x=new C,m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=t;y++){let M=n+y*h*i,v=Math.sin(M),S=Math.cos(M);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*v,d.y=e[b].y,d.z=e[b].x*S,a.push(d.x,d.y,d.z),u.x=y/t,u.y=b/(e.length-1),o.push(u.x,u.y);let _=l[3*b+0]*v,w=l[3*b+1],I=l[3*b+0]*S;c.push(_,w,I)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){let v=M+y*e.length,S=v,b=v+e.length,_=v+e.length+1,w=v+1;r.push(S,b,w),r.push(_,w,b)}this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("uv",new Re(o,2)),this.setAttribute("normal",new Re(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Ja=class s extends ys{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},qi=class s extends tt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*u-a;for(let M=0;M<c;M++){let v=M*d-r;p.push(v,-y,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let M=y+c*g,v=y+c*(g+1),S=y+1+c*(g+1),b=y+1+c*g;f.push(M,v,b),f.push(v,S,b)}this.setIndex(f),this.setAttribute("position",new Re(p,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},kl=class s extends tt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/i,f=new C,p=new Q;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let y=g+m,M=y,v=y+n+1,S=y+n+2,b=y+1;o.push(M,v,b),o.push(v,S,b)}}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Vl=class s extends tt{constructor(e=new Qs([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Re(i,3)),this.setAttribute("normal",new Re(r,3)),this.setAttribute("uv",new Re(a,2));function c(h){let d=i.length/3,u=h.extractPoints(t),f=u.shape,p=u.holes;li.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];li.isClockWise(y)===!0&&(p[m]=y.reverse())}let x=li.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];f=f.concat(y)}for(let m=0,g=f.length;m<g;m++){let y=f[m];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,g=x.length;m<g;m++){let y=x[m],M=y[0]+d,v=y[1]+d,S=y[2]+d;n.push(M,v,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return sM(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function sM(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Ka=class s extends tt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new C,u=new C,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],M=g/n,v=a+M*o,S=e*Math.cos(v),b=Math.sqrt(e*e-S*S),_=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let I=w/t,E=i+I*r;d.x=-b*Math.cos(E),d.y=S,d.z=b*Math.sin(E),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(I+_,1-M),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let M=h[g][y+1],v=h[g][y],S=h[g+1][y],b=h[g+1][y+1];(g!==0||a>0)&&f.push(M,v,b),(g!==n-1||l<Math.PI)&&f.push(v,S,b)}this.setIndex(f),this.setAttribute("position",new Re(p,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Gl=class s extends ys{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Hl=class s extends tt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],u=new C,f=new C,p=new C;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let y=g/i*r;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,y=(i+1)*(x-1)+m-1,M=(i+1)*(x-1)+m,v=(i+1)*x+m;l.push(g,y,v),l.push(y,M,v)}this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Wl=class s extends tt{constructor(e=1,t=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new C,u=new C,f=new C,p=new C,x=new C,m=new C,g=new C;for(let M=0;M<=n;++M){let v=M/n*r*Math.PI*2;y(v,r,a,e,f),y(v+.01,r,a,e,p),m.subVectors(p,f),g.addVectors(p,f),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let S=0;S<=i;++S){let b=S/i*Math.PI*2,_=-t*Math.cos(b),w=t*Math.sin(b);d.x=f.x+(_*g.x+w*x.x),d.y=f.y+(_*g.y+w*x.y),d.z=f.z+(_*g.z+w*x.z),l.push(d.x,d.y,d.z),u.subVectors(d,f).normalize(),c.push(u.x,u.y,u.z),h.push(M/n),h.push(S/i)}}for(let M=1;M<=n;M++)for(let v=1;v<=i;v++){let S=(i+1)*(M-1)+(v-1),b=(i+1)*M+(v-1),_=(i+1)*M+v,w=(i+1)*(M-1)+v;o.push(S,b,w),o.push(b,_,w)}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(h,2));function y(M,v,S,b,_){let w=Math.cos(M),I=Math.sin(M),E=S/v*M,L=Math.cos(E);_.x=b*(2+L)*.5*w,_.y=b*(2+L)*I*.5,_.z=b*Math.sin(E)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ql=class s extends tt{constructor(e=new Ya(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new Q,h=new C,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Re(d,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(f,2));function x(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),y(),g()}function m(M){h=e.getPointAt(M/t,h);let v=a.normals[M],S=a.binormals[M];for(let b=0;b<=i;b++){let _=b/i*Math.PI*2,w=Math.sin(_),I=-Math.cos(_);l.x=I*v.x+w*S.x,l.y=I*v.y+w*S.y,l.z=I*v.z+w*S.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=t;M++)for(let v=1;v<=i;v++){let S=(i+1)*(M-1)+(v-1),b=(i+1)*M+(v-1),_=(i+1)*M+v,w=(i+1)*(M-1)+v;p.push(S,b,w),p.push(b,_,w)}}function y(){for(let M=0;M<=t;M++)for(let v=0;v<=i;v++)c.x=M/t,c.y=v/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Ju[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Xl=class extends tt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new C,r=new C;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start,f=d.count;for(let p=u,x=Math.min(o.count,u+f);p<x;p+=3)for(let m=0;m<3;m++){let g=o.getX(p+m),y=o.getX(p+(m+1)%3);i.fromBufferAttribute(a,g),r.fromBufferAttribute(a,y),nx(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,d),nx(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Re(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function nx(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var ix=Object.freeze({__proto__:null,BoxGeometry:Ks,CapsuleGeometry:Tl,CircleGeometry:Al,ConeGeometry:Ha,CylinderGeometry:Ga,DodecahedronGeometry:El,EdgesGeometry:Rl,ExtrudeGeometry:Ol,IcosahedronGeometry:Bl,LatheGeometry:zl,OctahedronGeometry:Ja,PlaneGeometry:qi,PolyhedronGeometry:ys,RingGeometry:kl,ShapeGeometry:Vl,SphereGeometry:Ka,TetrahedronGeometry:Gl,TorusGeometry:Hl,TorusKnotGeometry:Wl,TubeGeometry:ql,WireframeGeometry:Xl}),Yl=class extends Qt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new we(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function $r(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(sx(i))i.isRenderTargetTexture?(_e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(sx(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Dn(s){let e={};for(let t=0;t<s.length;t++){let n=$r(s[t]);for(let i in n)e[i]=n[i]}return e}function sx(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function rM(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Rm(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Cm={clone:$r,merge:Dn},aM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,oM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends Qt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=aM,this.fragmentShader=oM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$r(e.uniforms),this.uniformsGroups=rM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new we().setHex(i.value);break;case"v2":this.uniforms[n].value=new Q().fromArray(i.value);break;case"v3":this.uniforms[n].value=new C().fromArray(i.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new je().fromArray(i.value);break;case"m4":this.uniforms[n].value=new We().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ja=class extends Mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qa=class extends Qt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ji,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zl=class extends Qa{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},$l=class extends Qt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new we(16777215),this.specular=new we(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ji,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=ho,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jl=class extends Qt{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new we(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ji,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Kl=class extends Qt{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ji,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},jl=class extends Qt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ji,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=ho,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},eo=class extends Qt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},to=class extends Qt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ql=class extends Qt{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new we(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ji,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},ec=class extends fn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Ti(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Ta(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Uv(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Np(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function Fv(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}function lM(s,e,t,n,i=30){let r=s.clone();r.name=e;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),d=[],u=[];for(let f=0;f<c.times.length;++f){let p=c.times[f]*i;if(!(p<t||p>=n)){d.push(c.times[f]);for(let x=0;x<h;++x)u.push(c.values[f*h+x])}}d.length!==0&&(c.times=Ti(d,c.times.constructor),c.values=Ti(u,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function cM(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let a=0;a<i;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,d=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=d/3);let u=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=f/3);let p=o.times.length-1,x;if(r<=o.times[0]){let g=h,y=d-h;x=o.values.slice(g,y)}else if(r>=o.times[p]){let g=p*d+h,y=g+d-h;x=o.values.slice(g,y)}else{let g=o.createInterpolant();g.evaluate(r),x=g.resultBuffer.slice()}l==="quaternion"&&new dn().fromArray(x).normalize().conjugate().toArray(x);let m=c.times.length;for(let g=0;g<m;++g)if(l==="quaternion")for(let y=0;y<f;y+=4){let M=g*f+y;dn.multiplyQuaternionsFlat(c.values,M,x,0,c.values,M)}else{let y=g*f+u,M=f-u*2;for(let v=0;v<M;++v)c.values[y+v]-=x[v]}}return s.blendMode=af,s}var Ku=class{static convertArray(e,t){return Ti(e,t)}static isTypedArray(e){return Sv(e)}static hasTangents(e){return Ta(e)}static getKeyframeOrder(e){return Uv(e)}static sortedArray(e,t,n){return Np(e,t,n)}static flattenJSON(e,t,n,i){Fv(e,t,n,i)}static subclip(e,t,n,i,r=30){return lM(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return cM(e,t,n,i)}},Ms=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tc=class extends Ms{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vs,endingEnd:Vs}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gs:r=e,o=2*t-n;break;case Ca:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gs:a=e,l=2*n-t;break;case Ca:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,y=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,M=(-1-f)*m+(1.5+f)*x+.5*p,v=f*m-f*x;for(let S=0;S!==o;++S)r[S]=g*a[h+S]+y*a[c+S]+M*a[l+S]+v*a[d+S];return r}},no=class extends Ms{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},nc=class extends Ms{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ic=class extends Ms{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-t)/(i-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let u=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*u+p*2,y=d[g],M=d[g+1],v=e*u+p*2,S=h[v],b=h[v+1],_=uM(n,t,y,S,i);r[p]=Ov(_,x,M,b,m)}return r}};function Ov(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function hM(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function uM(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=Ov(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=hM(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var kn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ti(t,this.TimeBufferType),this.values=Ti(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ti(e.times,Array),values:Ti(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Ta(e.settings)&&(n.settings={inTangents:Ti(e.settings.inTangents,Array),outTangents:Ti(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new no(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ic(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ra:t=this.InterpolantFactoryMethodDiscrete;break;case dl:t=this.InterpolantFactoryMethodLinear;break;case tl:t=this.InterpolantFactoryMethodSmooth;break;case Lu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return _e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return dl;case this.InterpolantFactoryMethodSmooth:return tl;case this.InterpolantFactoryMethodBezier:return Lu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Ta(this.settings)&&(rx(this.settings.inTangents,e),rx(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Ta(this.settings)&&(ax(this.settings.inTangents,e),ax(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ue("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Sv(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===tl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=t[d+p];if(x!==t[u+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Ta(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function rx(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function ax(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=dl;var Xi=class extends kn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Ra;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}};io.prototype.ValueTypeName="color";var Br=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}};Br.prototype.ValueTypeName="number";var sc=class extends Ms{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},zr=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}};zr.prototype.ValueTypeName="quaternion";zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends kn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Ra;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}};so.prototype.ValueTypeName="vector";var er=class{constructor(e="",t=-1,n=[],i=rh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(fM(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(kn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Uv(l);l=Np(l,1,h),c=Np(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Br(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let d=h[1],u=i[d];u||(i[d]=u=[]),u.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function dM(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Br;case"vector":case"vector2":case"vector3":case"vector4":return so;case"color":return io;case"quaternion":return zr;case"bool":case"boolean":return Xi;case"string":return Yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function fM(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=dM(s.type);if(s.times===void 0){let n=[],i=[];Fv(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Ta(s.settings)&&(t.settings={inTangents:Ti(s.settings.inTangents,Float32Array),outTangents:Ti(s.settings.outTangents,Float32Array)}),t}var Ai={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(ox(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!ox(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function ox(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ro=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Im=new ro,Sn=class{constructor(e){this.manager=e!==void 0?e:Im,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Sn.DEFAULT_MATERIAL_NAME="__DEFAULT";var fs={},Up=class extends Error{constructor(e,t){super(e),this.response=t}},hi=class extends Sn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ai.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(fs[e]!==void 0){fs[e].push({onLoad:t,onProgress:n,onError:i});return}fs[e]=[],fs[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&_e("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=fs[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0,x=0,m=new ReadableStream({start(g){y();function y(){d.read().then(({done:M,value:v})=>{if(M)g.close();else{x+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let b=0,_=h.length;b<_;b++){let w=h[b];w.onProgress&&w.onProgress(S)}g.enqueue(v),y()}},M=>{g.error(M)})}}});return new Response(m)}else throw new Up(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Ai.add(`file:${e}`,c);let h=fs[e];delete fs[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=fs[e];if(h===void 0)throw this.manager.itemError(e),c;delete fs[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ju=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new hi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):Ue(l),r.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=er.parse(e[n]);t.push(i)}return t}},Qu=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=[],o=new Ur,l=new hi(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(d){l.load(e[d],function(u){let f=r.parse(u,!0);a[d]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(o.minFilter=Dt),o.image=a,o.format=f.format,o.needsUpdate=!0,t&&t(o))},n,i)}if(Array.isArray(e))for(let d=0,u=e.length;d<u;++d)h(d);else l.load(e,function(d){let u=r.parse(d,!0);if(u.isCubemap){let f=u.mipmaps.length/u.mipmapCount;for(let p=0;p<f;p++){a[p]={mipmaps:[]};for(let x=0;x<u.mipmapCount;x++)a[p].mipmaps.push(u.mipmaps[p*u.mipmapCount+x]),a[p].format=u.format,a[p].width=u.width,a[p].height=u.height}o.image=a}else o.image.width=u.width,o.image.height=u.height,o.mipmaps=u.mipmaps;u.mipmapCount===1&&(o.minFilter=Dt),o.format=u.format,o.needsUpdate=!0,t&&t(o)},n,i);return o}},_a=new WeakMap,tr=class extends Sn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ai.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=_a.get(a);d===void 0&&(d=[],_a.set(a,d)),d.push({onLoad:t,onError:i})}return a}let o=Pa("img");function l(){h(),t&&t(this);let d=_a.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}_a.delete(this),r.manager.itemEnd(e)}function c(d){h(),i&&i(d),Ai.remove(`image:${e}`);let u=_a.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}_a.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ai.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},ed=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=new Js;r.colorSpace=On;let a=new tr(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return r}},td=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new _n,o=new hi(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):Ue(h);return}r._applyTexData(a,c),t&&t(a,c)},n,i),a}createDataTexture(e){let t=new _n;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Bn,e.wrapT=t.wrapT!==void 0?t.wrapT:Bn,e.magFilter=t.magFilter!==void 0?t.magFilter:Dt,e.minFilter=t.minFilter!==void 0?t.minFilter:Dt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=ni),t.mipmapCount===1&&(e.minFilter=Dt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},nd=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=new Ht,a=new tr(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ci=class extends wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rc=class extends Ci{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sp=new We,lx=new C,cx=new C,kr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lx.setFromMatrixPosition(e.matrixWorld),t.position.copy(lx),cx.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cx),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Sp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sp,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===qs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Sp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Mu=new C,Su=new dn,Gi=new C,Vr=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Mu,Su,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mu,Su,Gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Mu,Su,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mu,Su,Gi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},zs=new C,hx=new Q,ux=new Q,Yt=class extends Vr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zs.x,zs.y).multiplyScalar(-e/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zs.x,zs.y).multiplyScalar(-e/zs.z)}getViewSize(e,t){return this.getViewBounds(e,hx,ux),t.subVectors(ux,hx)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Er*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fp=class extends kr{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Cr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ac=class extends Ci{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Fp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Op=class extends kr{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0}},oc=class extends Ci{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Op}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Zi=class extends Vr{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bp=class extends kr{constructor(){super(new Zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lc=class extends Ci{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Bp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},cc=class extends Ci{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},hc=class extends Ci{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e,t){return super.copy(e,t),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},ao=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new C)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*i),t.addScaledVector(a[2],.488603*r),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*i)),t.addScaledVector(a[5],1.092548*(i*r)),t.addScaledVector(a[6],.315392*(3*r*r-1)),t.addScaledVector(a[7],1.092548*(n*r)),t.addScaledVector(a[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*i),t.addScaledVector(a[2],2*.511664*r),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*i),t.addScaledVector(a[5],2*.429043*i*r),t.addScaledVector(a[6],.743125*r*r-.247708),t.addScaledVector(a[7],2*.429043*n*r),t.addScaledVector(a[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}},uc=class extends Ci{constructor(e=new ao,t=1){super(void 0,t),vn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e,t){return super.copy(e,t),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},dx={},dc=class s extends Sn{constructor(e){super(e),this.textures={}}load(e,t,n,i){let r=this,a=new hi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):Ue(l),r.manager.itemError(e)}},n,i)}parse(e){let t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let n={ShadowMaterial:Yl,SpriteMaterial:Fa,RawShaderMaterial:ja,ShaderMaterial:Mn,PointsMaterial:za,MeshPhysicalMaterial:Zl,MeshStandardMaterial:Qa,MeshPhongMaterial:$l,MeshToonMaterial:Jl,MeshNormalMaterial:Kl,MeshLambertMaterial:jl,MeshDepthMaterial:eo,MeshDistanceMaterial:to,MeshBasicMaterial:Hi,MeshMatcapMaterial:Ql,LineDashedMaterial:ec,LineBasicMaterial:fn,Material:Qt,...dx}[e],i;return n===void 0?(vn(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),i=new Qt):i=new n,i}static registerMaterial(e,t){dx[e]=t}},oo=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},fc=class extends tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},pc=class extends Nr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},mc=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new hi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):Ue(l),r.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(f,p){if(t[p]!==void 0)return t[p];let m=f.interleavedBuffers[p],g=r(f,m.buffer),y=wa(m.type,g),M;return m.isInstancedInterleavedBuffer?M=new pc(y,m.stride,m.meshPerAttribute):M=new Nr(y,m.stride),M.uuid=m.uuid,m.usage!==void 0&&M.setUsage(m.usage),t[p]=M,M}function r(f,p){if(n[p]!==void 0)return n[p];let m=f.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}let a=e.isInstancedBufferGeometry?new fc:new tt;e.isInstancedBufferGeometry&&typeof e.instanceCount=="number"&&(a.instanceCount=e.instanceCount);let o=e.data.index;if(o!==void 0){let f=wa(o.type,o.array);a.setIndex(new At(f,1))}let l=e.data.attributes;for(let f in l){let p=l[f],x;if(p.isInterleavedBufferAttribute){let m=i(e.data,p.data);x=new $s(m,p.itemSize,p.offset,p.normalized)}else{let m=wa(p.type,p.array);p.isInstancedBufferAttribute?x=new _s(m,p.itemSize,p.normalized,p.meshPerAttribute):x=new At(m,p.itemSize,p.normalized)}p.name!==void 0&&(x.name=p.name),p.usage!==void 0&&x.setUsage(p.usage),p.gpuType!==void 0&&(x.gpuType=p.gpuType),a.setAttribute(f,x)}let c=e.data.morphAttributes;if(c)for(let f in c){let p=c[f],x=[];for(let m=0,g=p.length;m<g;m++){let y=p[m],M;if(y.isInterleavedBufferAttribute){let v=i(e.data,y.data);M=new $s(v,y.itemSize,y.offset,y.normalized)}else{let v=wa(y.type,y.array);M=new At(v,y.itemSize,y.normalized)}y.name!==void 0&&(M.name=y.name),y.usage!==void 0&&M.setUsage(y.usage),y.gpuType!==void 0&&(M.gpuType=y.gpuType),x.push(M)}a.morphAttributes[f]=x}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let d=e.data.groups||e.data.drawcalls||e.data.offsets;if(d!==void 0)for(let f=0,p=d.length;f!==p;++f){let x=d[f],m=x.count===null?1/0:x.count;a.addGroup(x.start,m,x.materialIndex)}let u=e.data.boundingSphere;return u!==void 0&&(a.boundingSphere=new Kt().fromJSON(u)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},bp={},id=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=this.path===""?oo.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new hi(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(d){i!==void 0&&i(d),Ue("ObjectLoader: Can't parse "+e+".",d.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),Ue("ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?oo.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let r=new hi(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(e,t),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,r,l,o,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let d=!1;for(let u in a)if(a[u].data instanceof HTMLImageElement){d=!0;break}d===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,r),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,i,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(e,t){bp[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let r=new Qs().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=new _l().fromJSON(e[r],i);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new mc;for(let r=0,a=e.length;r<a;r++){let o,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in ix?o=ix[l.type].fromJSON(l,t):l.type in bp?o=bp[l.type].fromJSON(l,t):_e(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let r=new dc;r.setTextures(t);for(let a=0,o=e.length;a<o;a++){let l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],r=er.parse(i);t[r.uuid]=r}return t}parseImages(e,t){let n=this,i={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:wa(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new ro(t);r=new tr(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){let d=e[c],u=d.url;if(Array.isArray(u)){let f=[];for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o(m);g!==null&&(g instanceof HTMLImageElement?f.push(g):f.push(new _n(g.data,g.width,g.height)))}i[d.uuid]=new Qn(f)}else{let f=o(d.url);i[d.uuid]=new Qn(f)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:wa(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){i=new tr(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.url;if(Array.isArray(c)){let h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d],p=await r(f);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new _n(p.data,p.width,p.height)))}n[l.uuid]=new Qn(h)}else{let h=await r(l.url);n[l.uuid]=new Qn(h)}}}return n}parseTextures(e,t){function n(r,a){return typeof r=="number"?r:(_e("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=e[r];o.image===void 0&&_e('ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&_e("ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,h;Array.isArray(c)?(h=new Js,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new _n:h=new Ht,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,pM)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],fx),h.wrapT=n(o.wrap[1],fx)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,px)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,px)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(e,t,n,i,r){let a;function o(u){return t[u]===void 0&&_e("ObjectLoader: Undefined geometry",u),t[u]}function l(u){if(u!==void 0){if(Array.isArray(u)){let f=[];for(let p=0,x=u.length;p<x;p++){let m=u[p];n[m]===void 0&&_e("ObjectLoader: Undefined material",m),f.push(n[m])}return f}return n[u]===void 0&&_e("ObjectLoader: Undefined material",u),n[u]}}function c(u){return i[u]===void 0&&_e("ObjectLoader: Undefined texture",u),i[u]}let h,d;switch(e.type){case"Scene":a=new Ys,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new we(e.background):a.background=c(e.background)),e.environment!==void 0&&(a.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new ml(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new pl(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new Yt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new Zi(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new cc(e.color,e.intensity);break;case"DirectionalLight":a=new lc(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new oc(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new hc(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new ac(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"",e.map!==void 0&&(a.map=c(e.map));break;case"HemisphereLight":a=new rc(e.color,e.groundColor,e.intensity);break;case"LightProbe":let u=new ao().fromArray(e.sh);a=new uc(u,e.intensity);break;case"SkinnedMesh":h=o(e.geometry),d=l(e.material),a=new vl(h,d),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":h=o(e.geometry),d=l(e.material),a=new Ot(h,d);break;case"InstancedMesh":h=o(e.geometry),d=l(e.material);let f=e.count,p=e.instanceMatrix,x=e.instanceColor;a=new yl(h,d,f),a.instanceMatrix=new _s(new Float32Array(p.array),16),x!==void 0&&(a.instanceColor=new _s(new Float32Array(x.array),x.itemSize)),e.morphTexture!==void 0&&(a.morphTexture=c(e.morphTexture.uuid));break;case"BatchedMesh":h=o(e.geometry),d=l(e.material),a=new Ml(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,d),a.geometry=h,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(m=>{let g=null,y=null;return m.boundingBox!==void 0&&(g=new an().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(y=new Kt().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:y}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e.availableInstanceIds.slice().sort((m,g)=>m-g),a._availableGeometryIds=e.availableGeometryIds.slice().sort((m,g)=>m-g),a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=c(e.matricesTexture.uuid),a._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new Kt().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new an().fromJSON(e.boundingBox));break;case"LOD":a=new xl;break;case"Line":a=new Ri(o(e.geometry),l(e.material));break;case"LineLoop":a=new Sl(o(e.geometry),l(e.material));break;case"LineSegments":a=new ei(o(e.geometry),l(e.material));break;case"PointCloud":case"Points":a=new bl(o(e.geometry),l(e.material));break;case"Sprite":a=new gl(l(e.material)),e.center!==void 0&&a.center.fromArray(e.center);break;case"Group":a=new ms;break;case"Bone":a=new Oa;break;default:a=new wt}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.pivot!==void 0&&(a.pivot=new C().fromArray(e.pivot)),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate),e.up!==void 0&&a.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=e.shadow.autoUpdate),e.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(a.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(a.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(a.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.static!==void 0&&(a.static=e.static),e.count!==void 0&&(a.count=e.count),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let u=e.children;for(let f=0;f<u.length;f++)a.add(this.parseObject(u[f],t,n,i,r))}if(e.animations!==void 0){let u=e.animations;for(let f=0;f<u.length;f++){let p=u[f];a.animations.push(r[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate),e.transition!==void 0&&(a.transition=e.transition);let u=e.levels;for(let f=0;f<u.length;f++){let p=u[f],x=a.getObjectByProperty("uuid",p.object);x!==void 0&&a.addLevel(x,p.distance,p.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?_e("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new wt}})}},pM={UVMapping:Sc,CubeReflectionMapping:ui,CubeRefractionMapping:$i,EquirectangularReflectionMapping:qr,EquirectangularRefractionMapping:Xr},fx={RepeatWrapping:Hs,ClampToEdgeWrapping:Bn,MirroredRepeatWrapping:Ea},px={NearestFilter:Ct,NearestMipmapNearestFilter:uo,NearestMipmapLinearFilter:bc,LinearFilter:Dt,LinearMipmapNearestFilter:jd,LinearMipmapLinearFilter:ni},wp=new WeakMap,sd=class extends Sn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&_e("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&_e("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ai.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{wp.has(a)===!0?(i&&i(wp.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ai.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),wp.set(l,c),Ai.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ai.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},bu,lo=class{static getContext(){return bu===void 0&&(bu=new(window.AudioContext||window.webkitAudioContext)),bu}static setContext(e){bu=e}},rd=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new hi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{let c=l.slice(0),h=lo.getContext(),d=e+"#decode";r.manager.itemStart(d),h.decodeAudioData(c,function(u){t(u),r.manager.itemEnd(d)}).catch(function(u){o(u),r.manager.itemEnd(d)})}catch(c){o(c)}},n,i);function o(l){i?i(l):Ue(l),r.manager.itemError(e)}}},mx=new We,gx=new We,Mr=new We,ad=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Yt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Yt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,Mr.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,a=t.near*Math.tan(Er*t.fov*.5)/t.zoom,o,l;gx.elements[12]=-i,mx.elements[12]=i,o=-a*t.aspect+r,l=a*t.aspect+r,Mr.elements[0]=2*t.near/(l-o),Mr.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(Mr),o=-a*t.aspect-r,l=a*t.aspect-r,Mr.elements[0]=2*t.near/(l-o),Mr.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(Mr)}this.cameraL.matrix.copy(e.matrixWorld).multiply(gx),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(mx),this.cameraR.matrixWorldNeedsUpdate=!0}},ya=-90,Ma=1,Gr=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Yt(ya,Ma,e,t);i.layers=this.layers,this.add(i);let r=new Yt(ya,Ma,e,t);r.layers=this.layers,this.add(r);let a=new Yt(ya,Ma,e,t);a.layers=this.layers,this.add(a);let o=new Yt(ya,Ma,e,t);o.layers=this.layers,this.add(o);let l=new Yt(ya,Ma,e,t);l.layers=this.layers,this.add(l);let c=new Yt(ya,Ma,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gc=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},xc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=mM.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function mM(){this._document.hidden===!1&&this.reset()}var Sr=new C,Tp=new dn,gM=new C,br=new C,wr=new C,od=class extends wt{constructor(){super(),this.type="AudioListener",this.context=lo.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new xc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Sr,Tp,gM),br.set(0,0,-1).applyQuaternion(Tp),wr.set(0,1,0).applyQuaternion(Tp),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Sr.x,n),t.positionY.linearRampToValueAtTime(Sr.y,n),t.positionZ.linearRampToValueAtTime(Sr.z,n),t.forwardX.linearRampToValueAtTime(br.x,n),t.forwardY.linearRampToValueAtTime(br.y,n),t.forwardZ.linearRampToValueAtTime(br.z,n),t.upX.linearRampToValueAtTime(wr.x,n),t.upY.linearRampToValueAtTime(wr.y,n),t.upZ.linearRampToValueAtTime(wr.z,n)}else t.setPosition(Sr.x,Sr.y,Sr.z),t.setOrientation(br.x,br.y,br.z,wr.x,wr.y,wr.z)}},vc=class extends wt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){_e("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){_e("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){_e("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){_e("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){_e("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(_e("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){_e("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(_e("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Tr=new C,xx=new dn,xM=new C,Ar=new C,ld=class extends vc{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Tr,xx,xM),Ar.set(0,0,1).applyQuaternion(xx);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Tr.x,n),t.positionY.linearRampToValueAtTime(Tr.y,n),t.positionZ.linearRampToValueAtTime(Tr.z,n),t.orientationX.linearRampToValueAtTime(Ar.x,n),t.orientationY.linearRampToValueAtTime(Ar.y,n),t.orientationZ.linearRampToValueAtTime(Ar.z,n)}else t.setPosition(Tr.x,Tr.y,Tr.z),t.setOrientation(Ar.x,Ar.y,Ar.z)}},cd=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},_c=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){dn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;dn.multiplyQuaternionsFlat(e,a,e,t,e,n),dn.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},Pm="\\[\\]\\.:\\/",vM=new RegExp("["+Pm+"]","g"),Lm="[^"+Pm+"]",_M="[^"+Pm.replace("\\.","")+"]",yM=/((?:WC+[\/:])*)/.source.replace("WC",Lm),MM=/(WCOD+)?/.source.replace("WCOD",_M),SM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lm),bM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lm),wM=new RegExp("^"+yM+MM+SM+bM+"$"),TM=["material","materials","bones","map"],wu=["__proto__","constructor","prototype"],zp=class{constructor(e,t,n){let i=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vM,"")}static parseTrackName(e){let t=wM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);TM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){_e("PropertyBinding: No target node found for track: "+this.path+".");return}if(wu.includes(n)||wu.includes(t.objectIndex)||wu.includes(i)||wu.includes(r)){Ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=zp;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hd=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=di(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=e.length,c=this.nCachedObjects_;for(let h=0,d=arguments.length;h!==d;++h){let u=arguments[h],f=u.uuid,p=t[f];if(p===void 0){p=l++,t[f]=p,e.push(u);for(let x=0,m=a;x!==m;++x)r[x].push(new bt(u,n[x],i[x]))}else if(p<c){o=e[p];let x=--c,m=e[x];t[m.uuid]=p,e[p]=m,t[f]=x,e[x]=u;for(let g=0,y=a;g!==y;++g){let M=r[g],v=M[x],S=M[p];M[p]=v,S===void 0&&(S=new bt(u,n[g],i[g])),M[x]=S}}else e[p]!==o&&Ue("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=t[c];if(h!==void 0&&h>=r){let d=r++,u=e[d];t[u.uuid]=h,e[h]=u,t[c]=d,e[d]=l;for(let f=0,p=i;f!==p;++f){let x=n[f],m=x[d],g=x[h];x[h]=m,x[d]=g}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,d=t[h];if(d!==void 0)if(delete t[h],d<r){let u=--r,f=e[u],p=--a,x=e[p];d!==u&&(t[f.uuid]=d),e[d]=f,u!==p&&(t[x.uuid]=u),e[u]=x,e.pop();for(let m=0,g=i;m!==g;++m){let y=n[m],M=y[u],v=y[p];y[d]=M,y[u]=v,y.pop()}}else{let u=--a,f=e[u];d!==u&&(t[f.uuid]=d),e[d]=f,e.pop();for(let p=0,x=i;p!==x;++p){let m=n[p];m[d]=m[u],m.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,d=new Array(c);i=r.length,n[e]=i,a.push(e),o.push(t),r.push(d);for(let u=h,f=l.length;u!==f;++u){let p=l[u];d[u]=new bt(p,e,t)}return d}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=i[o];t[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},yc=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Vs,endingEnd:Vs};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=fm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case af:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case rh:default:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===pm;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===dm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=Gs,i.endingEnd=Gs):(e?i.endingStart=this.zeroSlopeAtStart?Gs:Vs:i.endingStart=Ca,t?i.endingEnd=this.zeroSlopeAtEnd?Gs:Vs:i.endingEnd=Ca),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},AM=new Float32Array(1),ud=class extends qn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let d=0;d!==r;++d){let u=i[d],f=u.name,p=h.get(f);if(p!==void 0)++p.referenceCount,a[d]=p;else{if(p=a[d],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let x=t&&t._propertyBindings[d].binding.parsedPath;p=new _c(bt.create(n,f,x),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[d]=p}o[d].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let d=o.actionByRoot,u=(e._localRoot||this._root).uuid;d.delete(u),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(t);a===void 0&&(a=new Map,i.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new no(new Float32Array(2),new Float32Array(2),1,AM),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?er.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=rh),l!==void 0){let d=l.actionByRoot.get(r);if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new yc(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?er.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,d=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},dd=class extends Da{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new Pr(null,e,t,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(i)}},fd=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},EM=0,pd=class extends qn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:EM++}),this.name="",this.usage=ah,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let r=t[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},md=class{constructor(e,t,n,i,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},vx=new We,gd=class{constructor(e,t,n=0,i=1/0){this.ray=new vs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ue("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return vx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vx),this}intersectObject(e,t=!0,n=[]){return kp(e,this,n,t),n.sort(_x),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)kp(e[i],this,n,t);return n.sort(_x),n}};function _x(s,e){return s.distance-e.distance}function kp(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)kp(r[a],e,t,!0)}}var xd=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,_e("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},vd=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ye(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},_d=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},yd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},yx=new Q,Mc=class{constructor(e=new Q(1/0,1/0),t=new Q(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yx.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yx).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Mx=new C,Tu=new C,Sa=new C,ba=new C,Ap=new C,RM=new C,CM=new C,Md=class{constructor(e=new C,t=new C){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Mx.subVectors(e,this.start),Tu.subVectors(this.end,this.start);let n=Tu.dot(Tu);if(n===0)return 0;let r=Tu.dot(Mx)/n;return t&&(r=Ye(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=RM,n=CM){let i=10000000000000001e-32,r,a,o=this.start,l=e.start,c=this.end,h=e.end;Sa.subVectors(c,o),ba.subVectors(h,l),Ap.subVectors(o,l);let d=Sa.dot(Sa),u=ba.dot(ba),f=ba.dot(Ap);if(d<=i&&u<=i)return t.copy(o),n.copy(l),t.distanceToSquared(n);if(d<=i)r=0,a=f/u,a=Ye(a,0,1);else{let p=Sa.dot(Ap);if(u<=i)a=0,r=Ye(-p/d,0,1);else{let x=Sa.dot(ba),m=d*u-x*x;m!==0?r=Ye((x*f-p*u)/m,0,1):r=0,a=(x*r+f)/u,a<0?(a=0,r=Ye(-p/d,0,1)):a>1&&(a=1,r=Ye((x-p)/d,0,1))}}return t.copy(o).addScaledVector(Sa,r),n.copy(l).addScaledVector(ba,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Sx=new C,Sd=class extends wt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new tt,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Re(i,3));let r=new fn({fog:!1,toneMapped:!1});this.cone=new ei(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Sx.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Sx),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},ks=new C,Au=new We,Ep=new We,bd=class extends ei{constructor(e){let t=Bv(e),n=new tt,i=[],r=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Re(i,3)),n.setAttribute("color",new Re(r,3));let a=new fn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new we(255),l=new we(65280);this.setColors(o,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");Ep.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){let o=t[r];o.parent&&o.parent.isBone&&(Au.multiplyMatrices(Ep,o.matrixWorld),ks.setFromMatrixPosition(Au),i.setXYZ(a,ks.x,ks.y,ks.z),Au.multiplyMatrices(Ep,o.parent.matrixWorld),ks.setFromMatrixPosition(Au),i.setXYZ(a+1,ks.x,ks.y,ks.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Bv(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...Bv(s.children[t]));return e}var wd=class extends Ot{constructor(e,t,n){let i=new Ka(t,4,2),r=new Hi({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},IM=new C,bx=new we,wx=new we,Td=class extends wt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Ja(t);i.rotateY(Math.PI*.5),this.material=new Hi({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new At(a,3)),this.add(new Ot(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");bx.copy(this.light.color),wx.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let r=n<i/2?bx:wx;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(IM.setFromMatrixPosition(this.light.matrixWorld).negate())}},Ad=class extends ei{constructor(e=10,t=10,n=4473924,i=8947848){n=new we(n),i=new we(i);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let u=0,f=0,p=-o;u<=t;u++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let x=u===r?n:i;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let h=new tt;h.setAttribute("position",new Re(l,3)),h.setAttribute("color",new Re(c,3));let d=new fn({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Ed=class extends ei{constructor(e=10,t=16,n=8,i=64,r=4473924,a=8947848){r=new we(r),a=new we(a);let o=[],l=[];if(t>1)for(let d=0;d<t;d++){let u=d/t*(Math.PI*2),f=Math.sin(u)*e,p=Math.cos(u)*e;o.push(0,0,0),o.push(f,0,p);let x=d&1?r:a;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let d=0;d<n;d++){let u=d&1?r:a,f=e-e/n*d;for(let p=0;p<i;p++){let x=p/i*(Math.PI*2),m=Math.sin(x)*f,g=Math.cos(x)*f;o.push(m,0,g),l.push(u.r,u.g,u.b),x=(p+1)/i*(Math.PI*2),m=Math.sin(x)*f,g=Math.cos(x)*f,o.push(m,0,g),l.push(u.r,u.g,u.b)}}let c=new tt;c.setAttribute("position",new Re(o,3)),c.setAttribute("color",new Re(l,3));let h=new fn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Tx=new C,Eu=new C,Ax=new C,Rd=class extends wt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new tt;i.setAttribute("position",new Re([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new fn({fog:!1,toneMapped:!1});this.lightPlane=new Ri(i,r),this.add(this.lightPlane),i=new tt,i.setAttribute("position",new Re([0,0,0,0,0,1],3)),this.targetLine=new Ri(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Tx.setFromMatrixPosition(this.light.matrixWorld),Eu.setFromMatrixPosition(this.light.target.matrixWorld),Ax.subVectors(Eu,Tx),this.lightPlane.lookAt(Eu),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Eu),this.targetLine.scale.z=Ax.length()}},Ru=new C,Gt=new Vr,Cd=class extends ei{constructor(e){let t=new tt,n=new fn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,x){l(p),l(x)}function l(p){i.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(i.length/3-1)}t.setAttribute("position",new Re(i,3)),t.setAttribute("color",new Re(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new we(16755200),h=new we(16711680),d=new we(43775),u=new we(16777215),f=new we(3355443);this.setColors(c,h,d,u,f)}setColors(e,t,n,i,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,r,a;if(Gt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===Wn)r=-1,a=1;else if(this.camera.coordinateSystem===qs)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Xt("c",t,e,Gt,0,0,r),Xt("t",t,e,Gt,0,0,a),Xt("n1",t,e,Gt,-n,-i,r),Xt("n2",t,e,Gt,n,-i,r),Xt("n3",t,e,Gt,-n,i,r),Xt("n4",t,e,Gt,n,i,r),Xt("f1",t,e,Gt,-n,-i,a),Xt("f2",t,e,Gt,n,-i,a),Xt("f3",t,e,Gt,-n,i,a),Xt("f4",t,e,Gt,n,i,a),Xt("u1",t,e,Gt,n*.7,i*1.1,r),Xt("u2",t,e,Gt,-n*.7,i*1.1,r),Xt("u3",t,e,Gt,0,i*2,r),Xt("cf1",t,e,Gt,-n,0,a),Xt("cf2",t,e,Gt,n,0,a),Xt("cf3",t,e,Gt,0,-i,a),Xt("cf4",t,e,Gt,0,i,a),Xt("cn1",t,e,Gt,-n,0,r),Xt("cn2",t,e,Gt,n,0,r),Xt("cn3",t,e,Gt,0,-i,r),Xt("cn4",t,e,Gt,0,i,r),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Xt(s,e,t,n,i,r,a){Ru.set(i,r,a).unproject(n);let o=e[s];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Ru.x,Ru.y,Ru.z)}}var Cu=new an,Id=class extends ei{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new tt;r.setIndex(new At(n,1)),r.setAttribute("position",new At(i,3)),super(r,new fn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Cu.setFromObject(this.object),Cu.isEmpty())return;let e=Cu.min,t=Cu.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Pd=class extends ei{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new tt;r.setIndex(new At(n,1)),r.setAttribute("position",new Re(i,3)),super(r,new fn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Ld=class extends Ri{constructor(e,t=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new tt;a.setAttribute("position",new Re(r,3)),a.computeBoundingSphere(),super(a,new fn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new tt;l.setAttribute("position",new Re(o,3)),l.computeBoundingSphere(),this.add(new Ot(l,new Hi({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Ex=new C,Iu,Rp,Dd=class extends wt{constructor(e=new C(0,0,1),t=new C(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Iu===void 0&&(Iu=new tt,Iu.setAttribute("position",new Re([0,0,0,0,1,0],3)),Rp=new Ha(.5,1,5,1),Rp.translate(0,-.5,0)),this.position.copy(t),this.line=new Ri(Iu,new fn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ot(Rp,new Hi({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Ex.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Ex,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Nd=class extends ei{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new tt;i.setAttribute("position",new Re(t,3)),i.setAttribute("color",new Re(n,3));let r=new fn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){let i=new we,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Ud=class{constructor(){this.type="ShapePath",this.color=new we,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new js,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,a){return this.currentPath.bezierCurveTo(e,t,n,i,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,d=c.length;for(let u=0,f=d-1;u<d;f=u++){let p=c[u],x=c[f];p.y>l.y!=x.y>l.y&&l.x<(x.x-p.x)*(l.y-p.y)/(x.y-p.y)+p.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new Q);if(e(h,l))return h;let d=h.y,u=[],f=l.length;for(let p=0;p<f;p++){let x=l[p],m=l[(p+1)%f];if(x.y>d!=m.y>d){let g=x.x+(d-x.y)*(m.x-x.x)/(m.y-x.y);u.push(g)}}return u.length>1&&(u.sort((p,x)=>p-x),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(_e('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=li.area(c);if(h===0)continue;let d=new Mc;for(let u=0;u<c.length;u++)d.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:t(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let d=l-1;d>=0;d--){let u=r[d];if(u.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Qs;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new js;h.curves=l.subPath.curves,c.holes.push(h)}return a}},Fd=class extends qn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},ps=PM();function PM(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function LM(s){Math.abs(s)>65504&&_e("DataUtils.toHalfFloat(): Value out of range."),s=Ye(s,-65504,65504),ps.floatView[0]=s;let e=ps.uint32View[0],t=e>>23&511;return ps.baseTable[t]+((e&8388607)>>ps.shiftTable[t])}function DM(s){let e=s>>10;return ps.uint32View[0]=ps.mantissaTable[ps.offsetTable[e]+(s&1023)]+ps.exponentTable[e],ps.floatView[0]}var Od=class{static toHalfFloat(e){return LM(e)}static fromHalfFloat(e){return DM(e)}};function NM(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function UM(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function FM(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function df(s,e,t,n){let i=OM(n);switch(t){case sf:return s*e;case Zr:return s*e/i.components*i.byteLength;case fo:return s*e/i.components*i.byteLength;case bs:return s*e*2/i.components*i.byteLength;case Ec:return s*e*2/i.components*i.byteLength;case rf:return s*e*3/i.components*i.byteLength;case zn:return s*e*4/i.components*i.byteLength;case Rc:return s*e*4/i.components*i.byteLength;case po:case mo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case go:case xo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ic:case Lc:return Math.max(s,16)*Math.max(e,8)/4;case Cc:case Pc:return Math.max(s,8)*Math.max(e,8)/2;case Dc:case Nc:case Fc:case Oc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Uc:case vo:case Bc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case qc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case $c:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Qc:case eh:case th:return Math.ceil(s/4)*Math.ceil(e/4)*16;case nh:case ih:return Math.ceil(s/4)*Math.ceil(e/4)*8;case _o:case sh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function OM(s){switch(s){case bn:case Qd:return{byteLength:1,components:1};case Yr:case ef:case Vn:return{byteLength:2,components:1};case Tc:case Ac:return{byteLength:2,components:4};case wn:case wc:case yn:return{byteLength:4,components:1};case tf:case nf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Bd=class{static contain(e,t){return NM(e,t)}static cover(e,t){return UM(e,t)}static fill(e){return FM(e)}static getByteLength(e,t,n,i){return df(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?_e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function a_(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function BM(s){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(i);let f=0;for(let p=1;p<u.length;p++){let x=u[f],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];s.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var zM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kM=`#ifdef USE_ALPHAHASH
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
#endif`,VM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,GM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,HM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,WM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qM=`#ifdef USE_AOMAP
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
#endif`,XM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,YM=`#ifdef USE_BATCHING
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
#endif`,ZM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$M=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,JM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,KM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jM=`#ifdef USE_IRIDESCENCE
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
#endif`,QM=`#ifdef USE_BUMPMAP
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
#endif`,eS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,aS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,oS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lS=`#define PI 3.141592653589793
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
} // validated`,cS=`vec3 transformedNormal = objectNormal;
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
#endif`,hS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pS="gl_FragColor = linearToOutputTexel( gl_FragColor );",mS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gS=`#ifdef USE_ENVMAP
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
#endif`,xS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vS=`#ifdef USE_ENVMAP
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
#endif`,_S=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yS=`#ifdef USE_ENVMAP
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
#endif`,MS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,SS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,TS=`#ifdef USE_GRADIENTMAP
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
}`,AS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ES=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,RS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,CS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,IS=`#ifdef USE_ANISOTROPY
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
#endif`,PS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,LS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,DS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,NS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,US=`PhysicalMaterial material;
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
#endif`,FS=`uniform sampler2D dfgLUT;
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
}`,OS=`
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
#endif`,BS=`#if defined( RE_IndirectDiffuse )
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
#endif`,zS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,VS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,GS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,WS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,XS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,YS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ZS=`#if defined( USE_POINTS_UV )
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
#endif`,$S=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,JS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,KS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jS=`#if defined( USE_MORPHCOLORS )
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
#endif`,QS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eb=`#ifdef USE_MORPHTARGETS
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
#endif`,tb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ib=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ab=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ob=`#ifdef USE_NORMALMAP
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
#endif`,lb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ub=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,db=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_b=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bb=`float getShadowMask() {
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
}`,wb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tb=`#ifdef USE_SKINNING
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
#endif`,Ab=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Eb=`#ifdef USE_SKINNING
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
#endif`,Rb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ib=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lb=`#ifdef USE_TRANSMISSION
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
#endif`,Db=`#ifdef USE_TRANSMISSION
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
#endif`,Nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ob=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zb=`uniform sampler2D t2D;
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
}`,kb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vb=`uniform float backgroundBlurriness;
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
}`,Gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wb=`#include <common>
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
}`,qb=`#if DEPTH_PACKING == 3200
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
}`,Xb=`#define DISTANCE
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
}`,Yb=`#define DISTANCE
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
}`,Zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$b=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jb=`uniform float scale;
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
}`,Kb=`uniform vec3 diffuse;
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
}`,jb=`#include <common>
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
}`,Qb=`uniform vec3 diffuse;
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
}`,ew=`#define LAMBERT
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
}`,tw=`#define LAMBERT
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
}`,nw=`#define MATCAP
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
}`,iw=`#define MATCAP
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
}`,sw=`#define NORMAL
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
}`,rw=`#define NORMAL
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
}`,aw=`#define PHONG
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
}`,ow=`#define PHONG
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
}`,lw=`#define STANDARD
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
}`,cw=`#define STANDARD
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
}`,hw=`#define TOON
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
}`,uw=`#define TOON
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
}`,dw=`uniform float size;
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
}`,fw=`uniform vec3 diffuse;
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
}`,pw=`#include <common>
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
}`,mw=`uniform vec3 color;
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
}`,gw=`uniform float rotation;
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
}`,xw=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:zM,alphahash_pars_fragment:kM,alphamap_fragment:VM,alphamap_pars_fragment:GM,alphatest_fragment:HM,alphatest_pars_fragment:WM,aomap_fragment:qM,aomap_pars_fragment:XM,batching_pars_vertex:YM,batching_vertex:ZM,begin_vertex:$M,beginnormal_vertex:JM,bsdfs:KM,iridescence_fragment:jM,bumpmap_pars_fragment:QM,clipping_planes_fragment:eS,clipping_planes_pars_fragment:tS,clipping_planes_pars_vertex:nS,clipping_planes_vertex:iS,color_fragment:sS,color_pars_fragment:rS,color_pars_vertex:aS,color_vertex:oS,common:lS,defaultnormal_vertex:cS,displacementmap_pars_vertex:hS,displacementmap_vertex:uS,emissivemap_fragment:dS,emissivemap_pars_fragment:fS,colorspace_fragment:pS,colorspace_pars_fragment:mS,envmap_fragment:gS,envmap_common_pars_fragment:xS,envmap_pars_fragment:vS,envmap_pars_vertex:_S,envmap_physical_pars_fragment:IS,envmap_vertex:yS,fog_vertex:MS,fog_pars_vertex:SS,fog_fragment:bS,fog_pars_fragment:wS,gradientmap_pars_fragment:TS,lightmap_pars_fragment:AS,lights_lambert_fragment:ES,lights_lambert_pars_fragment:RS,lights_pars_begin:CS,lights_toon_fragment:PS,lights_toon_pars_fragment:LS,lights_phong_fragment:DS,lights_phong_pars_fragment:NS,lights_physical_fragment:US,lights_physical_pars_fragment:FS,lights_fragment_begin:OS,lights_fragment_maps:BS,lights_fragment_end:zS,lightprobes_pars_fragment:kS,logdepthbuf_fragment:VS,logdepthbuf_pars_fragment:GS,logdepthbuf_pars_vertex:HS,logdepthbuf_vertex:WS,map_fragment:qS,map_pars_fragment:XS,map_particle_fragment:YS,map_particle_pars_fragment:ZS,metalnessmap_fragment:$S,metalnessmap_pars_fragment:JS,morphinstance_vertex:KS,morphcolor_vertex:jS,morphnormal_vertex:QS,morphtarget_pars_vertex:eb,morphtarget_vertex:tb,normal_fragment_begin:nb,normal_fragment_maps:ib,normal_pars_fragment:sb,normal_pars_vertex:rb,normal_vertex:ab,normalmap_pars_fragment:ob,clearcoat_normal_fragment_begin:lb,clearcoat_normal_fragment_maps:cb,clearcoat_pars_fragment:hb,iridescence_pars_fragment:ub,opaque_fragment:db,packing:fb,premultiplied_alpha_fragment:pb,project_vertex:mb,dithering_fragment:gb,dithering_pars_fragment:xb,roughnessmap_fragment:vb,roughnessmap_pars_fragment:_b,shadowmap_pars_fragment:yb,shadowmap_pars_vertex:Mb,shadowmap_vertex:Sb,shadowmask_pars_fragment:bb,skinbase_vertex:wb,skinning_pars_vertex:Tb,skinning_vertex:Ab,skinnormal_vertex:Eb,specularmap_fragment:Rb,specularmap_pars_fragment:Cb,tonemapping_fragment:Ib,tonemapping_pars_fragment:Pb,transmission_fragment:Lb,transmission_pars_fragment:Db,uv_pars_fragment:Nb,uv_pars_vertex:Ub,uv_vertex:Fb,worldpos_vertex:Ob,background_vert:Bb,background_frag:zb,backgroundCube_vert:kb,backgroundCube_frag:Vb,cube_vert:Gb,cube_frag:Hb,depth_vert:Wb,depth_frag:qb,distance_vert:Xb,distance_frag:Yb,equirect_vert:Zb,equirect_frag:$b,linedashed_vert:Jb,linedashed_frag:Kb,meshbasic_vert:jb,meshbasic_frag:Qb,meshlambert_vert:ew,meshlambert_frag:tw,meshmatcap_vert:nw,meshmatcap_frag:iw,meshnormal_vert:sw,meshnormal_frag:rw,meshphong_vert:aw,meshphong_frag:ow,meshphysical_vert:lw,meshphysical_frag:cw,meshtoon_vert:hw,meshtoon_frag:uw,points_vert:dw,points_frag:fw,shadow_vert:pw,shadow_frag:mw,sprite_vert:gw,sprite_frag:xw},Mo=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Js(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ks(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:$r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:nr});r.uniforms.tEquirect.value=t;let a=new Ot(i,r),o=t.minFilter;return t.minFilter===ni&&(t.minFilter=Dt),new Gr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},mf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Gr(1,10,null),this._boxMesh=new Ot(new Ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ui||e.mapping===$i?(this._cubemapMaterial===null&&(this._cubemapMaterial=kv(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zv(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kv(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zv(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gf(s,e,t){return new Mo(s,{minFilter:ni,generateMipmaps:e,type:Vn,colorSpace:Ws,depthBuffer:t})}function So(s,e,t){return new Mn({name:s,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Ln,blending:nr,depthTest:!1,depthWrite:!1})}function zv(s){return So(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kv(s){return So(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vw=256,Vv=256,_w=512,Um=class{constructor(e){this._cubeMapGenerator=new mf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(oh(6/r),16),vw),o=Math.min(2*a,Vv),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=gf(a,!1,!1),n.texture.minFilter=Dt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=yw());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===ui||e.mapping===$i?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(oh(i),Vv),_w);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function yw(){return So("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Li={basic:{uniforms:Dn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Dn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new we(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Dn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Dn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Dn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new we(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Dn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Dn([Te.points,Te.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Dn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Dn([Te.common,Te.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Dn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Dn([Te.sprite,Te.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Dn([Te.common,Te.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Dn([Te.lights,Te.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Li.physical={uniforms:Dn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var ff={r:0,b:0,g:0},Mw=new We,o_=new je;o_.set(-1,0,0,0,1,0,0,0,1);function Sw(s,e,t,n,i,r){let a=new we(0),o=i===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function x(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let _=b.mapping;(_===ui||_===$i||_===qr||_===Xr)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(S):b=e.get(b)}return b}function m(S){let b=S.background,_=f.get(S);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(S,_));let w=S.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==w){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Um(s)),_.renderTarget=p.fromTexture(b,w,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function g(S){let b=!1,_=x(S);_===null?M(a,o):_&&_.isColor&&(M(_,1),b=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(S,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new Ot(new Ks(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:$r(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mw.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(o_),c.material.toneMapped=ut.getTransfer(_.colorSpace)!==St,(h!==_||d!==_.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ot(new qi(2,2),new Mn({name:"BackgroundMaterial",uniforms:$r(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ut.getTransfer(_.colorSpace)!==St,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function M(S,b){S.getRGB(ff,Rm(s)),t.buffers.color.setClear(ff.r,ff.g,ff.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,b=1){a.set(S),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,M(a,o)},render:g,addToRenderList:y,dispose:v}}function bw(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(L,F,N,O,V){let Y=!1,G=d(L,O,N,F);r!==G&&(r=G,c(r.object)),Y=f(L,O,N,V),Y&&p(L,O,N,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(L,F,N,O),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function d(L,F,N,O){let V=O.wireframe===!0,Y=n[F.id];Y===void 0&&(Y={},n[F.id]=Y);let G=L.isInstancedMesh===!0?L.id:0,j=Y[G];j===void 0&&(j={},Y[G]=j);let q=j[N.id];q===void 0&&(q={},j[N.id]=q);let te=q[V];return te===void 0&&(te=u(l()),q[V]=te),te}function u(L){let F=[],N=[],O=[];for(let V=0;V<t;V++)F[V]=0,N[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:O,object:L,attributes:{},index:null}}function f(L,F,N,O){let V=r.attributes,Y=F.attributes,G=0,j=N.getAttributes();for(let q in j)if(j[q].location>=0){let fe=V[q],Ee=Y[q];if(Ee===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Ee=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Ee=L.instanceColor)),fe===void 0||fe.attribute!==Ee||Ee&&fe.data!==Ee.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function p(L,F,N,O){let V={},Y=F.attributes,G=0,j=N.getAttributes();for(let q in j)if(j[q].location>=0){let fe=Y[q];fe===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(fe=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(fe=L.instanceColor));let Ee={};Ee.attribute=fe,fe&&fe.data&&(Ee.data=fe.data),V[q]=Ee,G++}r.attributes=V,r.attributesNum=G,r.index=O}function x(){let L=r.newAttributes;for(let F=0,N=L.length;F<N;F++)L[F]=0}function m(L){g(L,0)}function g(L,F){let N=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;N[L]=1,O[L]===0&&(s.enableVertexAttribArray(L),O[L]=1),V[L]!==F&&(s.vertexAttribDivisor(L,F),V[L]=F)}function y(){let L=r.newAttributes,F=r.enabledAttributes;for(let N=0,O=F.length;N<O;N++)F[N]!==L[N]&&(s.disableVertexAttribArray(N),F[N]=0)}function M(L,F,N,O,V,Y,G){G===!0?s.vertexAttribIPointer(L,F,N,V,Y):s.vertexAttribPointer(L,F,N,O,V,Y)}function v(L,F,N,O){x();let V=O.attributes,Y=N.getAttributes(),G=F.defaultAttributeValues;for(let j in Y){let q=Y[j];if(q.location>=0){let te=V[j];if(te===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(te=L.instanceColor)),te!==void 0){let fe=te.normalized,Ee=te.itemSize,Qe=e.get(te);if(Qe===void 0)continue;let Z=Qe.buffer,ye=Qe.type,Pe=Qe.bytesPerElement,Ve=ye===s.INT||ye===s.UNSIGNED_INT||te.gpuType===wc;if(te.isInterleavedBufferAttribute){let Me=te.data,Ge=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,Nt=te.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let qe=0;qe<q.locationSize;qe++)g(q.location+qe,Me.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let qe=0;qe<q.locationSize;qe++)m(q.location+qe);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let qe=0;qe<q.locationSize;qe++)M(q.location+qe,Ee/q.locationSize,ye,fe,Ge*Pe,(Nt+Ee/q.locationSize*qe)*Pe,Ve)}else{if(te.isInstancedBufferAttribute){for(let Me=0;Me<q.locationSize;Me++)g(q.location+Me,te.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Me=0;Me<q.locationSize;Me++)m(q.location+Me);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Me=0;Me<q.locationSize;Me++)M(q.location+Me,Ee/q.locationSize,ye,fe,Ee*Pe,Ee/q.locationSize*Me*Pe,Ve)}}else if(G!==void 0){let fe=G[j];if(fe!==void 0)switch(fe.length){case 2:s.vertexAttrib2fv(q.location,fe);break;case 3:s.vertexAttrib3fv(q.location,fe);break;case 4:s.vertexAttrib4fv(q.location,fe);break;default:s.vertexAttrib1fv(q.location,fe)}}}}y()}function S(){I();for(let L in n){let F=n[L];for(let N in F){let O=F[N];for(let V in O){let Y=O[V];for(let G in Y)h(Y[G].object),delete Y[G];delete O[V]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let N in F){let O=F[N];for(let V in O){let Y=O[V];for(let G in Y)h(Y[G].object),delete Y[G];delete O[V]}}delete n[L.id]}function _(L){for(let F in n){let N=n[F];for(let O in N){let V=N[O];if(V[L.id]===void 0)continue;let Y=V[L.id];for(let G in Y)h(Y[G].object),delete Y[G];delete V[L.id]}}}function w(L){for(let F in n){let N=n[F],O=L.isInstancedMesh===!0?L.id:0,V=N[O];if(V!==void 0){for(let Y in V){let G=V[Y];for(let j in G)h(G[j].object),delete G[j];delete V[Y]}delete N[O],Object.keys(N).length===0&&delete n[F]}}}function I(){E(),a=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function ww(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Tw(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==zn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==bn&&_!==yn&&!w&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(_e("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&_e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&_e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:S,samples:b}}function Aw(s){let e=this,t=null,n=0,i=!1,r=!1,a=new oi,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,M=y*4,v=g.clippingState||null;l.value=v,v=h(p,u,M,f);for(let S=0;S!==M;++S)v[S]=t[S];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,v=f;M!==x;++M,v+=4)a.copy(d[M]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Gv=256,Ew=3,Rw=20,l_=256,c_=16,Cw=3,Iw=new C,Pw=new we,hh=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=Iw}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Pw));let m=new Gr(n,i,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gv,oh(e))}_fromTexture(e,t){e.mapping===ui||e.mapping===$i?this._setSize(e.image.length===0?Gv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gf(e,!1,!1),n=Math.log2(e)-Ew;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gf(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lw(),this._integrationMaterial=Dw());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/c_);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Cw)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(l_*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Nw());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Lw(){return So("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${l_}u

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
	`)}function Dw(){return So("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:c_}},`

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
	`)}function Nw(){return So("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rw}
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
	`)}function Uw(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===qr||f===Xr)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Mo(p.height);return x.fromEquirectangularTexture(s,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===qr||f===Xr,x=f===ui||f===$i;if(p||x){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new hh(s)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new hh(s)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===qr?u.mapping=ui:f===Xr&&(u.mapping=$i),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Fw(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&vn("WebGLRenderer: "+n+" extension not supported."),i}}}function Ow(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],s.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,M=m.count>=65535?Ua:Na,v=new M(Math.ceil(y/3)*6,1),S=v.array;if(x!==null){let _=x.array;g=x.version;for(let w=0,I=0;w<y;w+=3){let E=_[w+0],L=_[w+1],F=_[w+2];S[I++]=E,S[I++]=L,S[I++]=L,S[I++]=F,S[I++]=F,S[I++]=E}}else{g=m.version;for(let _=0,w=0;_<y;_+=3){let I=_+0,E=_+1,L=_+2;S[w++]=I,S[w++]=E,S[w++]=E,S[w++]=L,S[w++]=L,S[w++]=I}}v.version=g;let b=r.get(p);b&&e.remove(b),r.set(p,v)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Bw(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function zw(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Ue("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function kw(s,e,t){let n=new WeakMap,i=new mt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let v=o.attributes.position.count*M,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*S*4*d),_=new Ir(b,v,S,d);_.type=yn,_.needsUpdate=!0;let w=M*4;for(let E=0;E<d;E++){let L=m[E],F=g[E],N=y[E],O=v*S*4*E;for(let V=0;V<L.count;V++){let Y=V*w;f===!0&&(i.fromBufferAttribute(L,V),b[O+Y+0]=i.x,b[O+Y+1]=i.y,b[O+Y+2]=i.z,b[O+Y+3]=0),p===!0&&(i.fromBufferAttribute(F,V),b[O+Y+4]=i.x,b[O+Y+5]=i.y,b[O+Y+6]=i.z,b[O+Y+7]=0),x===!0&&(i.fromBufferAttribute(N,V),b[O+Y+8]=i.x,b[O+Y+9]=i.y,b[O+Y+10]=i.z,b[O+Y+11]=N.itemSize===4?i.w:1)}}u={count:d,texture:_,size:new Q(v,S)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Vw(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Gw={[qd]:"LINEAR_TONE_MAPPING",[Xd]:"REINHARD_TONE_MAPPING",[Yd]:"CINEON_TONE_MAPPING",[Zd]:"ACES_FILMIC_TONE_MAPPING",[Jd]:"AGX_TONE_MAPPING",[Kd]:"NEUTRAL_TONE_MAPPING",[$d]:"CUSTOM_TONE_MAPPING"};function Hw(s,e,t,n,i,r){let a=new jt(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new tt;h.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Re([0,2,0,0,2,0],2));let d=new ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ot(h,d),f=new Zi(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,M=[],v=!1,S=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let w=0;w<M.length;w++){let I=M[w];I.setSize&&I.setSize(b,_)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let _=a.width,w=a.height;M.length>0&&o===null&&(o=new jt(_,w,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new jt(_,w,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&M.some(E=>E.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Xn(_,w),r===!0&&(c.format=Pi,c.type=sr)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let E=0;E<M.length;E++){let L=M[E];L.setSize&&L.setSize(_,w),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,_){if(m||b.toneMapping===Ii&&M.length===0)return!1;if(y=_,_!==null){let w=_.width,I=_.height;(a.width!==w||a.height!==I)&&this.setSize(w,I)}return v===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Ii,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=g,m=!0;let _=performance.now(),w=(_-S)/1e3;S=_;let I=a,E=o;for(let L=0;L<M.length;L++){let F=M[L];F.enabled!==!1&&(F.render(b,E,I,w),F.needsSwap!==!1&&(I=E,E=E===o?l:o))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,d.defines={},ut.getTransfer(p)===St&&(d.defines.SRGB_TRANSFER="");let L=Gw[x];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(y),b.render(u,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var h_=new Ht,u_=new Xn(1,1),d_=new ka(1),f_=new Ir,p_=new Pr,m_=new Js,Hv=[],Wv=[],qv=new Float32Array(16),Xv=new Float32Array(9),Yv=new Float32Array(4);function bo(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Hv[i];if(r===void 0&&(r=new Float32Array(i),Hv[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function on(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function ln(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function xf(s,e){let t=Wv[e];t===void 0&&(t=new Int32Array(e),Wv[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Ww(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function qw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;s.uniform2fv(this.addr,e),ln(t,e)}}function Xw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;s.uniform3fv(this.addr,e),ln(t,e)}}function Yw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;s.uniform4fv(this.addr,e),ln(t,e)}}function Zw(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;Yv.set(n),s.uniformMatrix2fv(this.addr,!1,Yv),ln(t,n)}}function $w(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;Xv.set(n),s.uniformMatrix3fv(this.addr,!1,Xv),ln(t,n)}}function Jw(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;qv.set(n),s.uniformMatrix4fv(this.addr,!1,qv),ln(t,n)}}function Kw(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function jw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;s.uniform2iv(this.addr,e),ln(t,e)}}function Qw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;s.uniform3iv(this.addr,e),ln(t,e)}}function eT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;s.uniform4iv(this.addr,e),ln(t,e)}}function tT(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function nT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;s.uniform2uiv(this.addr,e),ln(t,e)}}function iT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;s.uniform3uiv(this.addr,e),ln(t,e)}}function sT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;s.uniform4uiv(this.addr,e),ln(t,e)}}function vf(s){return s.version===0&&(s.compareFunction=cf,s.needsUpdate=!0),s}function rT(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=vf(u_):r=h_,t.setTexture2D(e||r,i)}function aT(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||p_,i)}function oT(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=vf(d_):r=m_,t.setTextureCube(e||r,i)}function lT(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||f_,i)}function cT(s){switch(s){case 5126:return Ww;case 35664:return qw;case 35665:return Xw;case 35666:return Yw;case 35674:return Zw;case 35675:return $w;case 35676:return Jw;case 5124:case 35670:return Kw;case 35667:case 35671:return jw;case 35668:case 35672:return Qw;case 35669:case 35673:return eT;case 5125:return tT;case 36294:return nT;case 36295:return iT;case 36296:return sT;case 35678:case 36198:case 36298:case 36306:case 35682:return rT;case 35679:case 36299:case 36307:return aT;case 35680:case 36300:case 36308:case 36293:return oT;case 36289:case 36303:case 36311:case 36292:return lT}}function hT(s,e){s.uniform1fv(this.addr,e)}function uT(s,e){let t=bo(e,this.size,2);s.uniform2fv(this.addr,t)}function dT(s,e){let t=bo(e,this.size,3);s.uniform3fv(this.addr,t)}function fT(s,e){let t=bo(e,this.size,4);s.uniform4fv(this.addr,t)}function pT(s,e){let t=bo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function mT(s,e){let t=bo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function gT(s,e){let t=bo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function xT(s,e){s.uniform1iv(this.addr,e)}function vT(s,e){s.uniform2iv(this.addr,e)}function _T(s,e){s.uniform3iv(this.addr,e)}function yT(s,e){s.uniform4iv(this.addr,e)}function MT(s,e){s.uniform1uiv(this.addr,e)}function ST(s,e){s.uniform2uiv(this.addr,e)}function bT(s,e){s.uniform3uiv(this.addr,e)}function wT(s,e){s.uniform4uiv(this.addr,e)}function TT(s,e,t){let n=this.cache,i=e.length,r=xf(t,i);on(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=vf(u_):a=h_;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function AT(s,e,t){let n=this.cache,i=e.length,r=xf(t,i);on(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||p_,r[a])}function ET(s,e,t){let n=this.cache,i=e.length,r=xf(t,i);on(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=vf(d_):a=m_;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function RT(s,e,t){let n=this.cache,i=e.length,r=xf(t,i);on(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||f_,r[a])}function CT(s){switch(s){case 5126:return hT;case 35664:return uT;case 35665:return dT;case 35666:return fT;case 35674:return pT;case 35675:return mT;case 35676:return gT;case 5124:case 35670:return xT;case 35667:case 35671:return vT;case 35668:case 35672:return _T;case 35669:case 35673:return yT;case 5125:return MT;case 36294:return ST;case 36295:return bT;case 36296:return wT;case 35678:case 36198:case 36298:case 36306:case 35682:return TT;case 35679:case 36299:case 36307:return AT;case 35680:case 36300:case 36308:case 36293:return ET;case 36289:case 36303:case 36311:case 36292:return RT}}var Fm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cT(t.type)}},Om=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=CT(t.type)}},Bm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Dm=/(\w+)(\])?(\[|\.)?/g;function Zv(s,e){s.seq.push(e),s.map[e.id]=e}function IT(s,e,t){let n=s.name,i=n.length;for(Dm.lastIndex=0;;){let r=Dm.exec(n),a=Dm.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Zv(t,c===void 0?new Fm(o,s,e):new Om(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new Bm(o),Zv(t,d)),t=d}}}var yo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);IT(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function $v(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var PT=37297,LT=0;function DT(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Jv=new je;function NT(s){ut._getMatrix(Jv,ut.workingColorSpace,s);let e=`mat3( ${Jv.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(s)){case Ia:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return _e("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Kv(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+DT(s.getShaderSource(e),o)}else return r}function UT(s,e){let t=NT(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var FT={[qd]:"Linear",[Xd]:"Reinhard",[Yd]:"Cineon",[Zd]:"ACESFilmic",[Jd]:"AgX",[Kd]:"Neutral",[$d]:"Custom"};function OT(s,e){let t=FT[e];return t===void 0?(_e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pf=new C;function BT(){ut.getLuminanceCoefficients(pf);let s=pf.x.toFixed(4),e=pf.y.toFixed(4),t=pf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zT(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ch).join(`
`)}function kT(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function VT(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function ch(s){return s!==""}function jv(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qv(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var GT=/^[ \t]*#include +<([\w\d./]+)>/gm;function zm(s){return s.replace(GT,HT)}function HT(s,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zm(t)}var WT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function e_(s){return s.replace(WT,qT)}function qT(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function t_(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var XT={[co]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function YT(s){return XT[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ZT={[$i]:"ENVMAP_MODE_REFRACTION"};function $T(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ZT[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var JT={[ho]:"ENVMAP_BLENDING_MULTIPLY",[cm]:"ENVMAP_BLENDING_MIX",[hm]:"ENVMAP_BLENDING_ADD"};function KT(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":JT[s.combine]||"ENVMAP_BLENDING_NONE"}function jT(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=YT(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$T(t),d=KT(t),u=zT(t),f=kT(r),p=i.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ch).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ch).join(`
`),m.length>0&&(m+=`
`)):(x=[t_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ch).join(`
`),m=[t_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?it.tonemapping_pars_fragment:"",t.toneMapping!==Ii?OT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,UT("linearToOutputTexel",t.outputColorSpace),BT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ch).join(`
`)),a=zm(a),a=jv(a,t),a=Qv(a,t),o=zm(o),o=jv(o,t),o=Qv(o,t),a=e_(a),o=e_(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+a,M=g+m+o,v=$v(i,i.VERTEX_SHADER,y),S=$v(i,i.FRAGMENT_SHADER,M);i.attachShader(p,v),i.attachShader(p,S),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(E){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(p)||"",F=i.getShaderInfoLog(v)||"",N=i.getShaderInfoLog(S)||"",O=L.trim(),V=F.trim(),Y=N.trim(),G=!0,j=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,v,S);else{let q=Kv(i,v,"vertex"),te=Kv(i,S,"fragment");Ue("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+q+`
`+te)}else O!==""?_e("WebGLProgram: Program Info Log:",O):(V===""||Y==="")&&(j=!1);j&&(E.diagnostics={runnable:G,programLog:O,vertexShader:{log:V,prefix:x},fragmentShader:{log:Y,prefix:m}})}i.deleteShader(v),i.deleteShader(S),_=new yo(i,p),w=VT(i,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(p,PT)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=LT++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=S,this}var QT=0,km=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vm(e),t.set(e,n)),n}},Vm=class{constructor(e){this.id=QT++,this.code=e,this.usedTimes=0}};function eA(s){return s===bs||s===vo||s===_o}function tA(s,e,t,n,i,r){let a=new Lr,o=new km,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,I,E,L,F){let N=E.fog,O=L.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=e.get(_.envMap||V,Y),j=u[_.type],q=n.precision;_.precision!==null&&(q=n.getMaxPrecision(_.precision),q!==_.precision&&_e("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let te=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,fe=te!==void 0?te.length:0,Ee=0;O.morphAttributes.position!==void 0&&(Ee=1),O.morphAttributes.normal!==void 0&&(Ee=2),O.morphAttributes.color!==void 0&&(Ee=3);let Qe,Z,ye,Pe;if(j){let be=Li[j];Qe=be.vertexShader,Z=be.fragmentShader}else{Qe=_.vertexShader,Z=_.fragmentShader;let be=o.getVertexShaderStage(_),st=o.getFragmentShaderStage(_);o.update(_,be,st),ye=be.id,Pe=st.id}let Ve=s.getRenderTarget(),Me=s.state.buffers.depth.getReversed(),Ge=L.isInstancedMesh===!0,Nt=L.isBatchedMesh===!0,qe=!!_.map,at=!!_.matcap,gt=!!G,ee=gt&&G.isPMREMTexture===!0,ue=!!_.aoMap,oe=!!_.lightMap,Ie=!!_.bumpMap&&_.wireframe===!1,xe=!!_.normalMap,et=!!_.displacementMap,ze=!!_.emissiveMap,lt=!!_.metalnessMap,ft=!!_.roughnessMap,_t=_.anisotropy>0,U=_.clearcoat>0,Zt=_.diffuseRoughness>0,ct=_.dispersion>0,Et=_.retroreflectivity>0,ce=_.iridescence>0,kt=_.sheen>0,Xe=_.transmission>0,Ke=_t&&!!_.anisotropyMap,R=U&&!!_.clearcoatMap,T=U&&!!_.clearcoatNormalMap,B=U&&!!_.clearcoatRoughnessMap,ie=Zt&&!!_.diffuseRoughnessMap,K=ce&&!!_.iridescenceMap,he=ce&&!!_.iridescenceThicknessMap,pe=kt&&!!_.sheenColorMap,$=kt&&!!_.sheenRoughnessMap,J=!!_.specularMap,de=!!_.specularColorMap,Le=!!_.specularIntensityMap,P=Xe&&!!_.transmissionMap,X=Xe&&!!_.thicknessMap,se=!!_.gradientMap,ae=!!_.alphaMap,ve=_.alphaTest>0,Se=!!_.alphaHash,Ze=!!_.extensions,re=Ii;_.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(re=s.toneMapping);let nt=ee?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Oe={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:Qe,fragmentShader:Z,defines:_.defines,customVertexShaderID:ye,customFragmentShaderID:Pe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:Nt,batchingColor:Nt&&L._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&L.instanceColor!==null,instancingMorph:Ge&&L.morphTexture!==null,outputColorSpace:Ve===null?s.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:qe,matcap:at,envMap:gt,envMapMode:gt&&G.mapping,envMapPMREM:ee,envMapMaxLod:ee?nt.length-1:null,envMapSize:ee?nt[0].width:null,aoMap:ue,lightMap:oe,bumpMap:Ie,normalMap:xe,displacementMap:et,emissiveMap:ze,normalMapObjectSpace:xe&&_.normalMapType===gm,normalMapTangentSpace:xe&&_.normalMapType===Ji,packedNormalMap:xe&&_.normalMapType===Ji&&eA(_.normalMap.format),metalnessMap:lt,roughnessMap:ft,anisotropy:_t,anisotropyMap:Ke,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:B,diffuseRoughness:Zt,diffuseRoughnessMap:ie,dispersion:ct,retroreflection:Et,iridescence:ce,iridescenceMap:K,iridescenceThicknessMap:he,sheen:kt,sheenColorMap:pe,sheenRoughnessMap:$,specularMap:J,specularColorMap:de,specularIntensityMap:Le,transmission:Xe,transmissionMap:P,thicknessMap:X,gradientMap:se,opaque:_.transparent===!1&&_.blending===Wr&&_.alphaToCoverage===!1,alphaMap:ae,alphaTest:ve,alphaHash:Se,combine:_.combine,mapUv:qe&&f(_.map.channel),aoMapUv:ue&&f(_.aoMap.channel),lightMapUv:oe&&f(_.lightMap.channel),bumpMapUv:Ie&&f(_.bumpMap.channel),normalMapUv:xe&&f(_.normalMap.channel),displacementMapUv:et&&f(_.displacementMap.channel),emissiveMapUv:ze&&f(_.emissiveMap.channel),metalnessMapUv:lt&&f(_.metalnessMap.channel),roughnessMapUv:ft&&f(_.roughnessMap.channel),anisotropyMapUv:Ke&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(_.sheenRoughnessMap.channel),specularMapUv:J&&f(_.specularMap.channel),specularColorMapUv:de&&f(_.specularColorMap.channel),specularIntensityMapUv:Le&&f(_.specularIntensityMap.channel),transmissionMapUv:P&&f(_.transmissionMap.channel),thicknessMapUv:X&&f(_.thicknessMap.channel),alphaMapUv:ae&&f(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(xe||_t),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(qe||ae),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&xe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Ee,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:re,decodeVideoTexture:qe&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===St,decodeVideoTextureEmissive:ze&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===St,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ti,flipSided:_.side===Ln,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ze&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&_.extensions.multiDraw===!0||Nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)w.push(I),w.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(m(w,_),g(w,_)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let w=u[_.type],I;if(w){let E=Li[w];I=Cm.clone(E.uniforms)}else I=_.uniforms;return I}function M(_,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new jT(s,w,_,i),c.push(I),h.set(w,I)),I}function v(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:b}}function nA(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function iA(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function n_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function i_(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,x,m,g){let y=s[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},s[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=p,y.materialVariant=a(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=m,y.group=g),e++,y}function l(u,f,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let M=o(u,f,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):t.push(M)}function c(u,f,p,x,m,g){let y=o(u,f,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||iA),n.length>1&&n.sort(f||n_),i.length>1&&i.sort(f||n_)}function d(){for(let u=e,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function sA(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new i_,s.set(n,[a])):i>=r.length?(a=new i_,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function rA(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new we};break;case"SpotLight":t={position:new C,direction:new C,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function aA(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var oA=0;function lA(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function cA(s){let e=new rA,t=aA(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new C,r=new We,a=new We;function o(c){let h=0,d=0,u=0,f=0,p=0,x=0,m=0,g=0,y=0,M=0,v=0,S=0,b=0,_=0,w=0,I=0;c.sort(lA);for(let L=0,F=c.length;L<F;L++){let N=c[L],O=N.color,V=N.intensity,Y=N.distance,G=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===bs?G=N.shadow.map.texture:G=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=O.r*V,d+=O.g*V,u+=O.b*V;else if(N.isSunLight){let j=e.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,te=t.get(N);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=te,n.sunShadowMap[p]=G;let fe=q.getViewportCount();for(let Ee=0;Ee<fe;Ee++)n.sunShadowMatrix[x+Ee]=q.getMatrix(Ee),n.sunShadowCascade[x+Ee]=q._cascadeData[Ee];x+=fe,p++}n.sun[f]=j,f++}else if(N.isDirectionalLight){let j=e.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,te=t.get(N);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=N.shadow.matrix,S++}n.directional[m]=j,m++}else if(N.isSpotLight){let j=e.get(N);j.position.setFromMatrixPosition(N.matrixWorld),j.color.copy(O).multiplyScalar(V),j.distance=Y,j.coneCos=Math.cos(N.angle),j.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),j.decay=N.decay,n.spot[y]=j;let q=N.shadow;if(N.map&&(n.spotLightMap[w]=N.map,w++,q.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[y]=q.matrix,N.castShadow){let te=t.get(N);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,n.spotShadow[y]=te,n.spotShadowMap[y]=G,_++}y++}else if(N.isRectAreaLight){let j=e.get(N);j.color.copy(O).multiplyScalar(V),j.halfWidth.set(N.width*.5,0,0),j.halfHeight.set(0,N.height*.5,0),n.rectArea[M]=j,M++}else if(N.isPointLight){let j=e.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),j.distance=N.distance,j.decay=N.decay,N.castShadow){let q=N.shadow,te=t.get(N);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,te.shadowCameraNear=q.camera.near,te.shadowCameraFar=q.camera.far,n.pointShadow[g]=te,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=N.shadow.matrix,b++}n.point[g]=j,g++}else if(N.isHemisphereLight){let j=e.get(N);j.skyColor.copy(N.color).multiplyScalar(V),j.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[v]=j,v++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==y||E.rectAreaLength!==M||E.hemiLength!==v||E.numSunShadows!==p||E.numDirectionalShadows!==S||E.numPointShadows!==b||E.numSpotShadows!==_||E.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,E.sunLength=f,E.directionalLength=m,E.pointLength=g,E.spotLength=y,E.rectAreaLength=M,E.hemiLength=v,E.numSunShadows=p,E.numDirectionalShadows=S,E.numPointShadows=b,E.numSpotShadows=_,E.numSpotMaps=w,n.version=oA++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let v=c[y];if(v.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),u++}else if(v.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function s_(s){let e=new cA(s),t=[],n=[],i=[];function r(d){h.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function hA(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new s_(s),e.set(i,[o])):r>=a.length?(o=new s_(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var uA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dA=`uniform sampler2D shadow_pass;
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
}`,fA=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],pA=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],r_=new We,lh=new C,Nm=new C;function mA(s,e,t){let n=new Wi,i=new Q,r=new Q,a=new mt,o=new eo,l=new to,c={},h=t.maxTextureSize,d={[Ss]:Ln,[Ln]:Ss,[ti]:ti},u=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:uA,fragmentShader:dA}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new tt;p.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ot(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=co;let g=this.type;this.render=function(b,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Wp&&(_e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=co);let I=s.getRenderTarget(),E=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),F=s.state;F.setBlending(nr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=g!==this.type;N&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=b.length;O<V;O++){let Y=b[O],G=Y.shadow;if(G===void 0){_e("WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let j=G.getFrameExtents();i.multiply(j),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/j.x),i.x=r.x*j.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/j.y),i.y=r.y*j.y,G.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Hr){if(Y.isPointLight){_e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new jt(i.x,i.y,{format:bs,type:Vn,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),G.map.texture.name=Y.name+".shadowMap",G.map.depthTexture=new Xn(i.x,i.y,yn),G.map.depthTexture.name=Y.name+".shadowMapDepth",G.map.depthTexture.format=Ei,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ct,G.map.depthTexture.magFilter=Ct}else Y.isPointLight?(G.map=new Mo(i.x),G.map.depthTexture=new ka(i.x,wn)):(G.map=new jt(i.x,i.y),G.map.depthTexture=new Xn(i.x,i.y,wn)),G.map.depthTexture.name=Y.name+".shadowMap",G.map.depthTexture.format=Ei,this.type===co?(G.map.depthTexture.compareFunction=q?lf:of,G.map.depthTexture.minFilter=Dt,G.map.depthTexture.magFilter=Dt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ct,G.map.depthTexture.magFilter=Ct);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let te=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Y.isPointLight!==!0&&G.updateMatrices(Y,w);let fe=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let Ee=0;Ee<te;Ee++){let Qe=G.getCamera(Ee);if(Y.isPointLight){let Z=G.camera,ye=G.matrix,Pe=Y.distance||Z.far;Pe!==Z.far&&(Z.far=Pe,Z.updateProjectionMatrix()),lh.setFromMatrixPosition(Y.matrixWorld),Z.position.copy(lh),Nm.copy(Z.position),Nm.add(fA[Ee]),Z.up.copy(pA[Ee]),Z.lookAt(Nm),Z.updateMatrixWorld(),ye.makeTranslation(-lh.x,-lh.y,-lh.z),r_.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(r_,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,Ee),s.clear();else{Ee===0&&(s.setRenderTarget(G.map),s.clear());let Z=G.getViewport(Ee);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(a)}n=G.getFrustum(Ee),v(_,w,Qe,Y,fe,this.type)}G.isPointLightShadow!==!0&&this.type===Hr&&y(G,w),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(I,E,L)};function y(b,_){let w=e.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new jt(i.x,i.y,{format:bs,type:Vn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(_,null,w,u,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(_,null,w,f,x,null)}function M(b,_,w,I){let E=null,L=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)E=L;else if(E=w.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=E.uuid,N=_.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let V=O[N];V===void 0&&(V=E.clone(),O[N]=V,_.addEventListener("dispose",S)),E=V}if(E.visible=_.visible,E.wireframe=_.wireframe,I===Hr?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:d[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let F=s.properties.get(E);F.light=w}return E}function v(b,_,w,I,E,L){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Hr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let O=e.update(b),V=b.material;if(Array.isArray(V)){let Y=O.groups;for(let G=0,j=Y.length;G<j;G++){let q=Y[G],te=V[q.materialIndex];if(te&&te.visible){let fe=M(b,te,I,L);b.onBeforeShadow(s,b,_,w,O,fe,q),s.renderBufferDirect(w,null,O,fe,b,q),b.onAfterShadow(s,b,_,w,O,fe,q)}}}else if(V.visible){let Y=M(b,V,I,L);b.onBeforeShadow(s,b,_,w,O,Y,null),s.renderBufferDirect(w,null,O,Y,b,null),b.onAfterShadow(s,b,_,w,O,Y,null)}}let N=b.children;for(let O=0,V=N.length;O<V;O++)v(N[O],_,w,I,E,L)}function S(b){b.target.removeEventListener("dispose",S);for(let w in c){let I=c[w],E=b.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function gA(s,e){function t(){let P=!1,X=new mt,se=null,ae=new mt(0,0,0,0);return{setMask:function(ve){se!==ve&&!P&&(s.colorMask(ve,ve,ve,ve),se=ve)},setLocked:function(ve){P=ve},setClear:function(ve,Se,Ze,re,nt){nt===!0&&(ve*=re,Se*=re,Ze*=re),X.set(ve,Se,Ze,re),ae.equals(X)===!1&&(s.clearColor(ve,Se,Ze,re),ae.copy(X))},reset:function(){P=!1,se=null,ae.set(-1,0,0,0)}}}function n(){let P=!1,X=!1,se=null,ae=null,ve=null;return{setReversed:function(Se){if(X!==Se){let Ze=e.get("EXT_clip_control");Se?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),X=Se;let re=ve;ve=null,this.setClear(re)}},getReversed:function(){return X},setTest:function(Se){Se?Me(s.DEPTH_TEST):Ge(s.DEPTH_TEST)},setMask:function(Se){se!==Se&&!P&&(s.depthMask(Se),se=Se)},setFunc:function(Se){if(X&&(Se=Ev[Se]),ae!==Se){switch(Se){case al:s.depthFunc(s.NEVER);break;case Rr:s.depthFunc(s.ALWAYS);break;case ol:s.depthFunc(s.LESS);break;case xs:s.depthFunc(s.LEQUAL);break;case ll:s.depthFunc(s.EQUAL);break;case cl:s.depthFunc(s.GEQUAL);break;case hl:s.depthFunc(s.GREATER);break;case ul:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ae=Se}},setLocked:function(Se){P=Se},setClear:function(Se){ve!==Se&&(ve=Se,X&&(Se=1-Se),s.clearDepth(Se))},reset:function(){P=!1,se=null,ae=null,ve=null,X=!1}}}function i(){let P=!1,X=null,se=null,ae=null,ve=null,Se=null,Ze=null,re=null,nt=null;return{setTest:function(Oe){P||(Oe?Me(s.STENCIL_TEST):Ge(s.STENCIL_TEST))},setMask:function(Oe){X!==Oe&&!P&&(s.stencilMask(Oe),X=Oe)},setFunc:function(Oe,be,st){(se!==Oe||ae!==be||ve!==st)&&(s.stencilFunc(Oe,be,st),se=Oe,ae=be,ve=st)},setOp:function(Oe,be,st){(Se!==Oe||Ze!==be||re!==st)&&(s.stencilOp(Oe,be,st),Se=Oe,Ze=be,re=st)},setLocked:function(Oe){P=Oe},setClear:function(Oe){nt!==Oe&&(s.clearStencil(Oe),nt=Oe)},reset:function(){P=!1,X=null,se=null,ae=null,ve=null,Se=null,Ze=null,re=null,nt=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,v=null,S=null,b=null,_=null,w=new we(0,0,0),I=0,E=!1,L=null,F=null,N=null,O=null,V=null,Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=j>=2);let te=null,fe={},Ee=s.getParameter(s.SCISSOR_BOX),Qe=s.getParameter(s.VIEWPORT),Z=new mt().fromArray(Ee),ye=new mt().fromArray(Qe);function Pe(P,X,se,ae){let ve=new Uint8Array(4),Se=s.createTexture();s.bindTexture(P,Se),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ze=0;Ze<se;Ze++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(X,0,s.RGBA,1,1,ae,0,s.RGBA,s.UNSIGNED_BYTE,ve):s.texImage2D(X+Ze,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ve);return Se}let Ve={};Ve[s.TEXTURE_2D]=Pe(s.TEXTURE_2D,s.TEXTURE_2D,1),Ve[s.TEXTURE_CUBE_MAP]=Pe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[s.TEXTURE_2D_ARRAY]=Pe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ve[s.TEXTURE_3D]=Pe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(s.DEPTH_TEST),a.setFunc(xs),xe(!1),et(zd),Me(s.CULL_FACE),oe(nr);function Me(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Ge(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function Nt(P,X){return P===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===X&&u[s.READ_FRAMEBUFFER]===X?!1:(s.bindFramebuffer(s.FRAMEBUFFER,X),u[s.DRAW_FRAMEBUFFER]=X,u[s.READ_FRAMEBUFFER]=X,!0):u[P]===X?!1:(s.bindFramebuffer(P,X),u[P]=X,!0)}function qe(P){return P===s.FRAMEBUFFER&&(P=s.DRAW_FRAMEBUFFER),u[P]||null}function at(P,X){let se=p,ae=!1;if(P){se=f.get(X),se===void 0&&(se=[],f.set(X,se));let ve=P.textures;if(se.length!==ve.length||se[0]!==s.COLOR_ATTACHMENT0){for(let Se=0,Ze=ve.length;Se<Ze;Se++)se[Se]=s.COLOR_ATTACHMENT0+Se;se.length=ve.length,ae=!0}}else se[0]!==s.BACK&&(se[0]=s.BACK,ae=!0);ae&&s.drawBuffers(se)}function gt(P){return x!==P?(s.useProgram(P),x=P,!0):!1}let ee={[ir]:s.FUNC_ADD,[Xp]:s.FUNC_SUBTRACT,[Yp]:s.FUNC_REVERSE_SUBTRACT};ee[Zp]=s.MIN,ee[$p]=s.MAX;let ue={[Jp]:s.ZERO,[Kp]:s.ONE,[jp]:s.SRC_COLOR,[Hd]:s.SRC_ALPHA,[sm]:s.SRC_ALPHA_SATURATE,[nm]:s.DST_COLOR,[em]:s.DST_ALPHA,[Qp]:s.ONE_MINUS_SRC_COLOR,[Wd]:s.ONE_MINUS_SRC_ALPHA,[im]:s.ONE_MINUS_DST_COLOR,[tm]:s.ONE_MINUS_DST_ALPHA,[rm]:s.CONSTANT_COLOR,[am]:s.ONE_MINUS_CONSTANT_COLOR,[om]:s.CONSTANT_ALPHA,[lm]:s.ONE_MINUS_CONSTANT_ALPHA};function oe(P,X,se,ae,ve,Se,Ze,re,nt,Oe){if(P===nr){m===!0&&(Ge(s.BLEND),m=!1);return}if(m===!1&&(Me(s.BLEND),m=!0),P!==qp){if(P!==g||Oe!==E){if((y!==ir||S!==ir)&&(s.blendEquation(s.FUNC_ADD),y=ir,S=ir),Oe)switch(P){case Wr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case kd:s.blendFunc(s.ONE,s.ONE);break;case Vd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Gd:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ue("WebGLState: Invalid blending: ",P);break}else switch(P){case Wr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case kd:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Vd:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gd:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",P);break}M=null,v=null,b=null,_=null,w.set(0,0,0),I=0,g=P,E=Oe}return}ve=ve||X,Se=Se||se,Ze=Ze||ae,(X!==y||ve!==S)&&(s.blendEquationSeparate(ee[X],ee[ve]),y=X,S=ve),(se!==M||ae!==v||Se!==b||Ze!==_)&&(s.blendFuncSeparate(ue[se],ue[ae],ue[Se],ue[Ze]),M=se,v=ae,b=Se,_=Ze),(re.equals(w)===!1||nt!==I)&&(s.blendColor(re.r,re.g,re.b,nt),w.copy(re),I=nt),g=P,E=!1}function Ie(P,X){P.side===ti?Ge(s.CULL_FACE):Me(s.CULL_FACE);let se=P.side===Ln;X&&(se=!se),xe(se),P.blending===Wr&&P.transparent===!1?oe(nr):oe(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ae=P.stencilWrite;o.setTest(ae),ae&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),lt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Me(s.SAMPLE_ALPHA_TO_COVERAGE):Ge(s.SAMPLE_ALPHA_TO_COVERAGE)}function xe(P){L!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),L=P)}function et(P){P!==Gp?(Me(s.CULL_FACE),P!==F&&(P===zd?s.cullFace(s.BACK):P===Hp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ge(s.CULL_FACE),F=P}function ze(P){P!==N&&(G&&s.lineWidth(P),N=P)}function lt(P,X,se){P?(Me(s.POLYGON_OFFSET_FILL),(O!==X||V!==se)&&(O=X,V=se,a.getReversed()&&(X=-X,se=-se),s.polygonOffset(X,se))):Ge(s.POLYGON_OFFSET_FILL)}function ft(P){P?Me(s.SCISSOR_TEST):Ge(s.SCISSOR_TEST)}function _t(P){P===void 0&&(P=s.TEXTURE0+Y-1),te!==P&&(s.activeTexture(P),te=P)}function U(P,X,se){se===void 0&&(te===null?se=s.TEXTURE0+Y-1:se=te);let ae=fe[se];ae===void 0&&(ae={type:void 0,texture:void 0},fe[se]=ae),(ae.type!==P||ae.texture!==X)&&(te!==se&&(s.activeTexture(se),te=se),s.bindTexture(P,X||Ve[P]),ae.type=P,ae.texture=X)}function Zt(){let P=fe[te];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ct(){try{s.compressedTexImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function Et(){try{s.compressedTexImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function ce(){try{s.texSubImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function kt(){try{s.texSubImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function Xe(){try{s.compressedTexSubImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function Ke(){try{s.compressedTexSubImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function R(){try{s.texStorage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function T(){try{s.texStorage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function B(){try{s.texImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function ie(){try{s.texImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function K(P){return d[P]!==void 0?d[P]:s.getParameter(P)}function he(P,X){d[P]!==X&&(s.pixelStorei(P,X),d[P]=X)}function pe(P){Z.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function $(P){ye.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),ye.copy(P))}function J(P,X){let se=c.get(X);se===void 0&&(se=new WeakMap,c.set(X,se));let ae=se.get(P);ae===void 0&&(ae=s.getUniformBlockIndex(X,P.name),s.uniformBlockBinding(X,ae,ae),se.set(P,ae))}function de(P,X,se){let ve=c.get(X).get(P);l[ve]!==se&&(s.bindBufferBase(s.UNIFORM_BUFFER,ve,se),l[ve]=se)}function Le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},te=null,fe={},u={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,v=null,S=null,b=null,_=null,w=new we(0,0,0),I=0,E=!1,L=null,F=null,N=null,O=null,V=null,Z.set(0,0,s.canvas.width,s.canvas.height),ye.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:Ge,bindFramebuffer:Nt,getBoundFramebuffer:qe,drawBuffers:at,useProgram:gt,setBlending:oe,setMaterial:Ie,setFlipSided:xe,setCullFace:et,setLineWidth:ze,setPolygonOffset:lt,setScissorTest:ft,activeTexture:_t,bindTexture:U,unbindTexture:Zt,compressedTexImage2D:ct,compressedTexImage3D:Et,texImage2D:B,texImage3D:ie,pixelStorei:he,getParameter:K,updateUBOMapping:J,uniformBlockBinding:de,texStorage2D:R,texStorage3D:T,texSubImage2D:ce,texSubImage3D:kt,compressedTexSubImage2D:Xe,compressedTexSubImage3D:Ke,scissor:pe,viewport:$,reset:Le}}function xA(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Q,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return m?new OffscreenCanvas(R,T):Pa("canvas")}function y(R,T,B){let ie=1,K=Ke(R);if((K.width>B||K.height>B)&&(ie=B/Math.max(K.width,K.height)),ie<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let he=Math.floor(ie*K.width),pe=Math.floor(ie*K.height);u===void 0&&(u=g(he,pe));let $=T?g(he,pe):u;return $.width=he,$.height=pe,$.getContext("2d").drawImage(R,0,0,he,pe),_e("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+he+"x"+pe+")."),$}else return"data"in R&&_e("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),R;return R}function M(R){return R.type===yn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function v(R){s.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(R,T,B,ie,K,he=!1){if(R!==null){if(s[R]!==void 0)return s[R];_e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pe;ie&&(pe=e.get("EXT_texture_norm16"),pe||_e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=T;if(T===s.RED&&(B===s.FLOAT&&($=s.R32F),B===s.HALF_FLOAT&&($=s.R16F),B===s.UNSIGNED_BYTE&&($=s.R8),B===s.UNSIGNED_SHORT&&pe&&($=pe.R16_EXT),B===s.SHORT&&pe&&($=pe.R16_SNORM_EXT)),T===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.R8UI),B===s.UNSIGNED_SHORT&&($=s.R16UI),B===s.UNSIGNED_INT&&($=s.R32UI),B===s.BYTE&&($=s.R8I),B===s.SHORT&&($=s.R16I),B===s.INT&&($=s.R32I)),T===s.RG&&(B===s.FLOAT&&($=s.RG32F),B===s.HALF_FLOAT&&($=s.RG16F),B===s.UNSIGNED_BYTE&&($=s.RG8),B===s.UNSIGNED_SHORT&&pe&&($=pe.RG16_EXT),B===s.SHORT&&pe&&($=pe.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.RG8UI),B===s.UNSIGNED_SHORT&&($=s.RG16UI),B===s.UNSIGNED_INT&&($=s.RG32UI),B===s.BYTE&&($=s.RG8I),B===s.SHORT&&($=s.RG16I),B===s.INT&&($=s.RG32I)),T===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.RGB8UI),B===s.UNSIGNED_SHORT&&($=s.RGB16UI),B===s.UNSIGNED_INT&&($=s.RGB32UI),B===s.BYTE&&($=s.RGB8I),B===s.SHORT&&($=s.RGB16I),B===s.INT&&($=s.RGB32I)),T===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.RGBA8UI),B===s.UNSIGNED_SHORT&&($=s.RGBA16UI),B===s.UNSIGNED_INT&&($=s.RGBA32UI),B===s.BYTE&&($=s.RGBA8I),B===s.SHORT&&($=s.RGBA16I),B===s.INT&&($=s.RGBA32I)),T===s.RGB&&(B===s.UNSIGNED_SHORT&&pe&&($=pe.RGB16_EXT),B===s.SHORT&&pe&&($=pe.RGB16_SNORM_EXT),B===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),T===s.RGBA){let J=he?Ia:ut.getTransfer(K);B===s.FLOAT&&($=s.RGBA32F),B===s.HALF_FLOAT&&($=s.RGBA16F),B===s.UNSIGNED_BYTE&&($=J===St?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT&&pe&&($=pe.RGBA16_EXT),B===s.SHORT&&pe&&($=pe.RGBA16_SNORM_EXT),B===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(R,T){let B;return R?T===null||T===wn||T===sr?B=s.DEPTH24_STENCIL8:T===yn?B=s.DEPTH32F_STENCIL8:T===Yr&&(B=s.DEPTH24_STENCIL8,_e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===wn||T===sr?B=s.DEPTH_COMPONENT24:T===yn?B=s.DEPTH_COMPONENT32F:T===Yr&&(B=s.DEPTH_COMPONENT16),B}function w(R,T){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ct&&R.minFilter!==Dt?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function I(R){let T=new WeakRef(R);n.get(R).__ref=T,p.add(T),x.register(R,T,T)}function E(R){let T=n.get(R).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function L(R){N(R.target)}function F(R){O(R.target)}function N(R){R.removeEventListener("dispose",L),E(R),Y(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function O(R){R.removeEventListener("dispose",F),E(R),j(R)}function V(){for(let R of p){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):N(T))}p.clear(),d.clear()}function Y(R){let T=n.get(R);if(T.__webglInit===void 0)return;let B=R.source,ie=f.get(B);if(ie){let K=ie[T.__cacheKey];K.usedTimes--,K.usedTimes===0&&G(R),Object.keys(ie).length===0&&f.delete(B)}n.remove(R)}function G(R){let T=n.get(R);s.deleteTexture(T.__webglTexture);let B=R.source,ie=f.get(B);delete ie[T.__cacheKey],a.memory.textures--}function j(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let B=R.depthTexture;if(B&&B.renderTarget===R&&N(B),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let he=0;he<T.__webglFramebuffer[K].length;he++)s.deleteFramebuffer(T.__webglFramebuffer[K][he]);else s.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)s.deleteFramebuffer(T.__webglFramebuffer[K]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ie=R.textures;for(let K=0,he=ie.length;K<he;K++){let pe=n.get(ie[K]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(ie[K])}n.remove(R)}let q=0;function te(){q=0}function fe(){return q}function Ee(R){q=R}function Qe(){let R=q;return R>=i.maxTextures&&_e("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,R}function Z(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function ye(R,T){let B=n.get(R);if(R.isVideoTexture&&kt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let ie=R.image;if(ie===null)_e("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)_e("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(B,R,T);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+T)}function Pe(R,T){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){oe(B,R,T);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+T)}function Ve(R,T){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){oe(B,R,T);return}t.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+T)}function Me(R,T){let B=n.get(R);if(R.version>0&&B.__version!==R.version){Ie(B,R,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+T)}let Ge={[Hs]:s.REPEAT,[Bn]:s.CLAMP_TO_EDGE,[Ea]:s.MIRRORED_REPEAT},Nt={[Ct]:s.NEAREST,[uo]:s.NEAREST_MIPMAP_NEAREST,[bc]:s.NEAREST_MIPMAP_LINEAR,[Dt]:s.LINEAR,[jd]:s.LINEAR_MIPMAP_NEAREST,[ni]:s.LINEAR_MIPMAP_LINEAR},qe={[vm]:s.NEVER,[cf]:s.ALWAYS,[_m]:s.LESS,[of]:s.LEQUAL,[ym]:s.EQUAL,[lf]:s.GEQUAL,[Mm]:s.GREATER,[Sm]:s.NOTEQUAL};function at(R,T){let B=T.magFilter,ie=T.minFilter;if(T.type===yn&&T.format!==Ei&&T.format!==Pi&&e.has("OES_texture_float_linear")===!1&&((B!==Ct||ie!==Ct&&ie!==uo)&&vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Ct,ie=ie!==Ct&&ie!==Dt&&T.mipmaps.length>0?uo:Ct),s.texParameteri(R,s.TEXTURE_WRAP_S,Ge[T.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Ge[T.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Ge[T.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Nt[B]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Nt[ie]),T.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,qe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ct||T.minFilter!==bc&&T.minFilter!==ni||T.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function gt(R,T){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",L),I(T));let ie=T.source,K=f.get(ie);K===void 0&&(K={},f.set(ie,K));let he=Z(T);if(he!==R.__cacheKey){K[he]===void 0&&(K[he]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[he].usedTimes++;let pe=K[R.__cacheKey];pe!==void 0&&(K[R.__cacheKey].usedTimes--,pe.usedTimes===0&&G(T)),R.__cacheKey=he,R.__webglTexture=K[he].texture}return B}function ee(R,T,B){return Math.floor(Math.floor(R/B)/T)}function ue(R,T,B,ie){let he=R.updateRanges;if(he.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,B,ie,T.data);else{he.sort((Le,P)=>Le.start-P.start);let pe=0;for(let Le=1;Le<he.length;Le++){let P=he[pe],X=he[Le],se=P.start+P.count,ae=ee(X.start,T.width,4),ve=ee(P.start,T.width,4);X.start<=se+1&&ae===ve&&ee(X.start+X.count-1,T.width,4)===ae?P.count=Math.max(P.count,X.start+X.count-P.start):(++pe,he[pe]=X)}he.length=pe+1;let $=t.getParameter(s.UNPACK_ROW_LENGTH),J=t.getParameter(s.UNPACK_SKIP_PIXELS),de=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Le=0,P=he.length;Le<P;Le++){let X=he[Le],se=Math.floor(X.start/4),ae=Math.ceil(X.count/4),ve=se%T.width,Se=Math.floor(se/T.width),Ze=ae,re=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(s.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(s.TEXTURE_2D,0,ve,Se,Ze,re,B,ie,T.data)}R.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,$),t.pixelStorei(s.UNPACK_SKIP_PIXELS,J),t.pixelStorei(s.UNPACK_SKIP_ROWS,de)}}function oe(R,T,B){let ie=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ie=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ie=s.TEXTURE_3D);let K=gt(R,T),he=T.source;t.bindTexture(ie,R.__webglTexture,s.TEXTURE0+B);let pe=n.get(he);if(he.version!==pe.__version||K===!0){if(t.activeTexture(s.TEXTURE0+B),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let re=ut.getPrimaries(ut.workingColorSpace),nt=T.colorSpace===Ki?null:ut.getPrimaries(T.colorSpace),Oe=T.colorSpace===Ki||re===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let J=y(T.image,!1,i.maxTextureSize);J=Xe(T,J);let de=r.convert(T.format,T.colorSpace),Le=r.convert(T.type),P=b(T.internalFormat,de,Le,T.normalized,T.colorSpace,T.isVideoTexture);at(ie,T);let X,se=T.mipmaps,ae=T.isVideoTexture!==!0,ve=pe.__version===void 0||K===!0,Se=he.dataReady,Ze=w(T,J);if(T.isDepthTexture)P=_(T.format===Pi,T.type),ve&&(ae?t.texStorage2D(s.TEXTURE_2D,1,P,J.width,J.height):t.texImage2D(s.TEXTURE_2D,0,P,J.width,J.height,0,de,Le,null));else if(T.isDataTexture)if(se.length>0){ae&&ve&&t.texStorage2D(s.TEXTURE_2D,Ze,P,se[0].width,se[0].height);for(let re=0,nt=se.length;re<nt;re++)X=se[re],ae?Se&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,X.width,X.height,de,Le,X.data):t.texImage2D(s.TEXTURE_2D,re,P,X.width,X.height,0,de,Le,X.data);T.generateMipmaps=!1}else ae?(ve&&t.texStorage2D(s.TEXTURE_2D,Ze,P,J.width,J.height),Se&&ue(T,J,de,Le)):t.texImage2D(s.TEXTURE_2D,0,P,J.width,J.height,0,de,Le,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ae&&ve&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ze,P,se[0].width,se[0].height,J.depth);for(let re=0,nt=se.length;re<nt;re++)if(X=se[re],T.format!==zn)if(de!==null)if(ae){if(Se)if(T.layerUpdates.size>0){let Oe=df(X.width,X.height,T.format,T.type);for(let be of T.layerUpdates){let st=X.data.subarray(be*Oe/X.data.BYTES_PER_ELEMENT,(be+1)*Oe/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,be,X.width,X.height,1,de,st)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,X.width,X.height,J.depth,de,X.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,re,P,X.width,X.height,J.depth,0,X.data,0,0);else _e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Se&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,X.width,X.height,J.depth,de,Le,X.data):t.texImage3D(s.TEXTURE_2D_ARRAY,re,P,X.width,X.height,J.depth,0,de,Le,X.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ae&&ve&&t.texStorage2D(s.TEXTURE_2D,Ze,P,se[0].width,se[0].height);for(let re=0,nt=se.length;re<nt;re++)X=se[re],T.format!==zn?de!==null?ae?Se&&t.compressedTexSubImage2D(s.TEXTURE_2D,re,0,0,X.width,X.height,de,X.data):t.compressedTexImage2D(s.TEXTURE_2D,re,P,X.width,X.height,0,X.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Se&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,X.width,X.height,de,Le,X.data):t.texImage2D(s.TEXTURE_2D,re,P,X.width,X.height,0,de,Le,X.data)}else if(T.isDataArrayTexture)if(ae){if(ve&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ze,P,J.width,J.height,J.depth),Se)if(T.layerUpdates.size>0){let re=df(J.width,J.height,T.format,T.type);for(let nt of T.layerUpdates){let Oe=J.data.subarray(nt*re/J.data.BYTES_PER_ELEMENT,(nt+1)*re/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,J.width,J.height,1,de,Le,Oe)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,de,Le,J.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,P,J.width,J.height,J.depth,0,de,Le,J.data);else if(T.isData3DTexture)ae?(ve&&t.texStorage3D(s.TEXTURE_3D,Ze,P,J.width,J.height,J.depth),Se&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,de,Le,J.data)):t.texImage3D(s.TEXTURE_3D,0,P,J.width,J.height,J.depth,0,de,Le,J.data);else if(T.isFramebufferTexture){if(ve)if(ae)t.texStorage2D(s.TEXTURE_2D,Ze,P,J.width,J.height);else{let re=J.width,nt=J.height;for(let Oe=0;Oe<Ze;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,P,re,nt,0,de,Le,null),re>>=1,nt>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let re=s.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==re){re.appendChild(J),d.add(T),re.onpaint=st=>{let $t=st.changedElements;for(let _i of d)$t.includes(_i.image)&&(_i.needsUpdate=!0)},re.requestPaint();return}let nt;try{nt=re.getElementImageDefaultSize(J)}catch(st){if(st.name!=="InvalidStateError")throw st;re.requestPaint();return}let Oe=Math.ceil(nt.width),be=Math.ceil(nt.height);if(Oe===0||be===0)return;(ve||R.__width!==Oe||R.__height!==be)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Oe,be,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=Oe,R.__height=be),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,J,{width:Oe,height:be}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(se.length>0){if(ae&&ve){let re=Ke(se[0]);t.texStorage2D(s.TEXTURE_2D,Ze,P,re.width,re.height)}for(let re=0,nt=se.length;re<nt;re++)X=se[re],ae?Se&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,de,Le,X):t.texImage2D(s.TEXTURE_2D,re,P,de,Le,X);T.generateMipmaps=!1}else if(ae){if(ve){let re=Ke(J);t.texStorage2D(s.TEXTURE_2D,Ze,P,re.width,re.height)}Se&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,de,Le,J)}else t.texImage2D(s.TEXTURE_2D,0,P,de,Le,J);M(T)&&T.mipmapsAutoUpdate===!0&&v(ie),pe.__version=he.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Ie(R,T,B){if(T.image.length!==6)return;let ie=gt(R,T),K=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+B);let he=n.get(K);if(K.version!==he.__version||ie===!0){t.activeTexture(s.TEXTURE0+B);let pe=ut.getPrimaries(ut.workingColorSpace),$=T.colorSpace===Ki?null:ut.getPrimaries(T.colorSpace),J=T.colorSpace===Ki||pe===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let de=T.isCompressedTexture||T.image[0].isCompressedTexture,Le=T.image[0]&&T.image[0].isDataTexture,P=[];for(let be=0;be<6;be++)!de&&!Le?P[be]=y(T.image[be],!0,i.maxCubemapSize):P[be]=Le?T.image[be].image:T.image[be],P[be]=Xe(T,P[be]);let X=P[0],se=r.convert(T.format,T.colorSpace),ae=r.convert(T.type),ve=b(T.internalFormat,se,ae,T.normalized,T.colorSpace),Se=T.isVideoTexture!==!0,Ze=he.__version===void 0||ie===!0,re=K.dataReady,nt=w(T,X);at(s.TEXTURE_CUBE_MAP,T);let Oe;if(T.isDepthTexture){if(ve=_(T.format===Pi,T.type),Ze)if(Se)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,ve,X.width,X.height);else for(let be=0;be<6;be++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ve,X.width,X.height,0,se,ae,null)}else if(de){Se&&Ze&&t.texStorage2D(s.TEXTURE_CUBE_MAP,nt,ve,X.width,X.height);for(let be=0;be<6;be++){Oe=P[be].mipmaps;for(let st=0;st<Oe.length;st++){let $t=Oe[st];T.format!==zn?se!==null?Se?re&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,0,0,$t.width,$t.height,se,$t.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,ve,$t.width,$t.height,0,$t.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,0,0,$t.width,$t.height,se,ae,$t.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,ve,$t.width,$t.height,0,se,ae,$t.data)}}}else{if(Oe=T.mipmaps,Se&&Ze){Oe.length>0&&nt++;let be=Ke(P[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,nt,ve,be.width,be.height)}for(let be=0;be<6;be++)if(Le){Se?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,P[be].width,P[be].height,se,ae,P[be].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ve,P[be].width,P[be].height,0,se,ae,P[be].data);for(let st=0;st<Oe.length;st++){let _i=Oe[st].image[be].image;Se?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,0,0,_i.width,_i.height,se,ae,_i.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,ve,_i.width,_i.height,0,se,ae,_i.data)}}else{Se?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,se,ae,P[be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ve,se,ae,P[be]);for(let st=0;st<Oe.length;st++){let $t=Oe[st];Se?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,0,0,se,ae,$t.image[be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,ve,se,ae,$t.image[be])}}}M(T)&&T.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),he.__version=K.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function xe(R,T,B,ie,K,he){let pe=r.convert(B.format,B.colorSpace),$=r.convert(B.type),J=b(B.internalFormat,pe,$,B.normalized,B.colorSpace),de=n.get(T),Le=n.get(B);if(Le.__renderTarget=T,!de.__hasExternalTextures){let P=Math.max(1,T.width>>he),X=Math.max(1,T.height>>he);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?t.texImage3D(K,he,J,P,X,T.depth,0,pe,$,null):t.texImage2D(K,he,J,P,X,0,pe,$,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),ce(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,K,Le.__webglTexture,0,Et(T)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ie,K,Le.__webglTexture,he),t.bindFramebuffer(s.FRAMEBUFFER,null)}function et(R,T,B){if(s.bindRenderbuffer(s.RENDERBUFFER,R),T.depthBuffer){let ie=T.depthTexture,K=ie&&ie.isDepthTexture?ie.type:null,he=_(T.stencilBuffer,K),pe=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ce(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et(T),he,T.width,T.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et(T),he,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,he,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,R)}else{let ie=T.textures;for(let K=0;K<ie.length;K++){let he=ie[K],pe=r.convert(he.format,he.colorSpace),$=r.convert(he.type),J=b(he.internalFormat,pe,$,he.normalized,he.colorSpace);ce(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et(T),J,T.width,T.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et(T),J,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,J,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ze(R,T,B){let ie=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(T.depthTexture);K.__renderTarget=T;let he=ie?T.depthTexture.image[0]:T.depthTexture.image;(!K.__webglTexture||he.width!==T.width||he.height!==T.height)&&(he.width=T.width,he.height=T.height,T.depthTexture.needsUpdate=!0),ie?Me(T.depthTexture,0):ye(T.depthTexture,0);let pe=K.__webglTexture,$=Et(T),J=ie?s.TEXTURE_CUBE_MAP_POSITIVE_X+B:s.TEXTURE_2D,de=T.depthTexture.format===Pi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ei)ce(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,J,pe,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,de,J,pe,0);else if(T.depthTexture.format===Pi)ce(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,J,pe,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,de,J,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(R){let T=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let ie=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ie){let K=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ie.removeEventListener("dispose",K)};ie.addEventListener("dispose",K),T.__depthDisposeCallback=K}T.__boundDepthTexture=ie}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(B)for(let ie=0;ie<6;ie++)ze(T.__webglFramebuffer[ie],R,ie);else R.texture.mipmaps.length>0?ze(T.__webglFramebuffer[0],R,0):ze(T.__webglFramebuffer,R,0);else if(B){T.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ie]),T.__webglDepthbuffer[ie]===void 0)T.__webglDepthbuffer[ie]=s.createRenderbuffer(),et(T.__webglDepthbuffer[ie],R,!1);else{let K=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer[ie];s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,he)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),et(T.__webglDepthbuffer,R,!1);else{let K=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,he)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ft(R,T,B){let ie=n.get(R);T!==void 0&&xe(ie.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&lt(R)}function _t(R){let T=R.texture,B=n.get(R),ie=n.get(T);R.addEventListener("dispose",F),I(R);let K=R.textures,he=R.isWebGLCubeRenderTarget===!0,pe=K.length>1;if(pe||(ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture()),ie.__version=T.version,a.memory.textures++),he){B.__webglFramebuffer=[];for(let $=0;$<6;$++)if(T.mipmaps.length>0){B.__webglFramebuffer[$]=[];for(let J=0;J<T.mipmaps.length;J++)B.__webglFramebuffer[$][J]=s.createFramebuffer()}else B.__webglFramebuffer[$]=s.createFramebuffer()}else{if(T.mipmaps.length>0){B.__webglFramebuffer=[];for(let $=0;$<T.mipmaps.length;$++)B.__webglFramebuffer[$]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(pe)for(let $=0,J=K.length;$<J;$++){let de=n.get(K[$]);de.__webglTexture===void 0&&(de.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&ce(R)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let $=0;$<K.length;$++){let J=K[$];B.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[$]);let de=r.convert(J.format,J.colorSpace),Le=r.convert(J.type),P=b(J.internalFormat,de,Le,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),X=Et(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,X,P,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,B.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),et(B.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(he){t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture),at(s.TEXTURE_CUBE_MAP,T);for(let $=0;$<6;$++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)xe(B.__webglFramebuffer[$][J],R,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else xe(B.__webglFramebuffer[$],R,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);M(T)?v(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let $=0,J=K.length;$<J;$++){let de=K[$],Le=n.get(de),P=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(P,Le.__webglTexture),at(P,de),xe(B.__webglFramebuffer,R,de,s.COLOR_ATTACHMENT0+$,P,0),M(de)&&v(P)}t.unbindTexture()}else{let $=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture($,ie.__webglTexture),at($,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)xe(B.__webglFramebuffer[J],R,T,s.COLOR_ATTACHMENT0,$,J);else xe(B.__webglFramebuffer,R,T,s.COLOR_ATTACHMENT0,$,0);M(T)?v($):T.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&lt(R)}function U(R){let T=R.textures;for(let B=0,ie=T.length;B<ie;B++){let K=T[B];if(M(K)&&K.mipmapsAutoUpdate===!0){let he=S(R),pe=n.get(K).__webglTexture;t.bindTexture(he,pe),v(he),t.unbindTexture()}}}let Zt=[];function ct(R){if(R.samples>0){if(ce(R)===!1){let T=R.textures,B=R.width,ie=R.height,K=s.COLOR_BUFFER_BIT,he=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=n.get(R),$=T.length>1;if($)for(let de=0;de<T.length;de++)t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let de=0;de<T.length;de++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let Le=n.get(T[de]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Le,0)}s.blitFramebuffer(0,0,B,ie,0,0,B,ie,K,s.NEAREST),l===!0&&(Zt.length=0,Zt.push(s.COLOR_ATTACHMENT0+de),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Zt.push(he),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Zt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let de=0;de<T.length;de++){t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let Le=n.get(T[de]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,Le,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Et(R){return Math.min(i.maxSamples,R.samples)}function ce(R){let T=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function kt(R){let T=a.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Xe(R,T){let B=R.colorSpace,ie=R.format,K=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==Ws&&B!==Ki&&(ut.getTransfer(B)===St?(ie!==zn||K!==bn)&&_e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",B)),T}function Ke(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Qe,this.resetTextureUnits=te,this.getTextureUnits=fe,this.setTextureUnits=Ee,this.setTexture2D=ye,this.setTexture2DArray=Pe,this.setTexture3D=Ve,this.setTextureCube=Me,this.rebindTextures=ft,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ce,this.dispose=V}function g_(s,e){function t(n,i=Ki){let r,a=ut.getTransfer(i);if(n===bn)return s.UNSIGNED_BYTE;if(n===Tc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ac)return s.UNSIGNED_SHORT_5_5_5_1;if(n===tf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===nf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qd)return s.BYTE;if(n===ef)return s.SHORT;if(n===Yr)return s.UNSIGNED_SHORT;if(n===wc)return s.INT;if(n===wn)return s.UNSIGNED_INT;if(n===yn)return s.FLOAT;if(n===Vn)return s.HALF_FLOAT;if(n===sf)return s.ALPHA;if(n===rf)return s.RGB;if(n===zn)return s.RGBA;if(n===Ei)return s.DEPTH_COMPONENT;if(n===Pi)return s.DEPTH_STENCIL;if(n===Zr)return s.RED;if(n===fo)return s.RED_INTEGER;if(n===bs)return s.RG;if(n===Ec)return s.RG_INTEGER;if(n===Rc)return s.RGBA_INTEGER;if(n===po||n===mo||n===go||n===xo)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Ic||n===Pc||n===Lc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===vo||n===Bc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dc||n===Nc)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fc)return r.COMPRESSED_R11_EAC;if(n===Oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===vo)return r.COMPRESSED_RG11_EAC;if(n===Bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zc||n===kc||n===Vc||n===Gc||n===Hc||n===Wc||n===qc||n===Xc||n===Yc||n===Zc||n===$c||n===Jc||n===Kc||n===jc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$c)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qc||n===eh||n===th)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qc)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nh||n===ih||n===_o||n===sh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var vA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_A=`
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

}`,Gm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mn({vertexShader:vA,fragmentShader:_A,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hm=class extends qn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Gm,g={},y=t.getContextAttributes(),M=null,v=null,S=[],b=[],_=new Q,w=null,I=null,E=new Yt;E.viewport=new mt;let L=new Yt;L.viewport=new mt;let F=[E,L],N=new gc,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ye=S[Z];return ye===void 0&&(ye=new Dr,S[Z]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(Z){let ye=S[Z];return ye===void 0&&(ye=new Dr,S[Z]=ye),ye.getGripSpace()},this.getHand=function(Z){let ye=S[Z];return ye===void 0&&(ye=new Dr,S[Z]=ye),ye.getHandSpace()};function Y(Z){let ye=b.indexOf(Z.inputSource);if(ye===-1)return;let Pe=S[ye];Pe!==void 0&&(Pe.update(Z.inputSource,Z.frame,c||a),Pe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",j);for(let Z=0;Z<S.length;Z++){let ye=b[Z];ye!==null&&(b[Z]=null,S[Z].disconnect(ye))}O=null,V=null,m.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(M),f=null,u=null,d=null,i=null,v=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&_e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&_e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",G),i.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Ve=null,Me=null;y.depth&&(Me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=y.stencil?Pi:Ei,Ve=y.stencil?sr:wn);let Ge={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ge),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new jt(u.textureWidth,u.textureHeight,{format:zn,type:bn,depthTexture:new Xn(u.textureWidth,u.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Pe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Pe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new jt(f.framebufferWidth,f.framebufferHeight,{format:zn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Qe.setContext(i),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Z){for(let ye=0;ye<Z.removed.length;ye++){let Pe=Z.removed[ye],Ve=b.indexOf(Pe);Ve>=0&&(b[Ve]=null,S[Ve].disconnect(Pe))}for(let ye=0;ye<Z.added.length;ye++){let Pe=Z.added[ye],Ve=b.indexOf(Pe);if(Ve===-1){for(let Ge=0;Ge<S.length;Ge++)if(Ge>=b.length){b.push(Pe),Ve=Ge;break}else if(b[Ge]===null){b[Ge]=Pe,Ve=Ge;break}if(Ve===-1)break}let Me=S[Ve];Me&&Me.connect(Pe)}}function q(Z,ye){ye===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ye.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let ye=Z.near,Pe=Z.far;m.texture!==null&&(m.depthNear>0&&(ye=m.depthNear),m.depthFar>0&&(Pe=m.depthFar)),N.near=L.near=E.near=ye,N.far=L.far=E.far=Pe,(O!==N.near||V!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,V=N.far),N.layers.mask=Z.layers.mask|6,E.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let Ve=Z.parent,Me=N.cameras;q(N,Ve);for(let Ge=0;Ge<Me.length;Ge++)q(Me[Ge],Ve);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),te(Z,N,Ve)};function te(Z,ye,Pe){Pe===null?Z.matrix.copy(ye.matrixWorld):(Z.matrix.copy(Pe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ye.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ye.projectionMatrix),Z.projectionMatrixInverse.copy(ye.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Cr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Z){return g[Z]};let fe=null;function Ee(Z,ye){if(h=ye.getViewerPose(c||a),p=ye,h!==null){let Pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ve=!1;Pe.length!==N.cameras.length&&(N.cameras.length=0,Ve=!0);for(let qe=0;qe<Pe.length;qe++){let at=Pe[qe],gt=null;if(f!==null)gt=f.getViewport(at);else{let ue=d.getViewSubImage(u,at);gt=ue.viewport,qe===0&&(e.setRenderTargetTextures(v,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(v))}let ee=F[qe];ee===void 0&&(ee=new Yt,ee.layers.enable(qe),ee.viewport=new mt,F[qe]=ee),ee.matrix.fromArray(at.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(at.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(gt.x,gt.y,gt.width,gt.height),qe===0&&(N.matrix.copy(ee.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ve===!0&&N.cameras.push(ee)}let Me=i.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let qe=d.getDepthInformation(Pe[0]);qe&&qe.isValid&&qe.texture&&m.init(qe,i.renderState)}if(Me&&Me.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let qe=0;qe<Pe.length;qe++){let at=Pe[qe].camera;if(at){let gt=g[at];gt||(gt=new Va,g[at]=gt);let ee=d.getCameraImage(at);gt.sourceTexture=ee}}}}for(let Pe=0;Pe<S.length;Pe++){let Ve=b[Pe],Me=S[Pe];Ve!==null&&Me!==void 0&&Me.update(Ve,ye,c||a)}fe&&fe(Z,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),p=null}let Qe=new a_;Qe.setAnimationLoop(Ee),this.setAnimationLoop=function(Z){fe=Z},this.dispose=function(){}}},yA=new We,x_=new je;x_.set(-1,0,0,0,1,0,0,0,1);function MA(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Rm(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ln&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ln&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),M=y.envMap,v=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(yA.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(x_),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ln&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function SA(s,e,t,n){let i={},r={};function a(y,M){let v=M.program;n.uniformBlockBinding(y,v,i[y.id])}function o(y,M){let v=i[y.id];v===void 0&&(p(y),v=l(y),i[y.id]=v,y.addEventListener("dispose",m));let S=M.program;n.updateUBOMapping(y,S);let b=e.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let M=s.createBuffer(),v=y.__size,S=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,v,S),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(y){let M=i[y.id],v=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,_=v.length;b<_;b++){let w=v[b];if(Array.isArray(w))for(let I=0,E=w.length;I<E;I++)h(w[I],b,I,S);else h(w,b,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,M,v,S){if(u(y,M,v,S)===!0){let b=y.__offset,_=y.value;if(Array.isArray(_)){let w=0;for(let I=0;I<_.length;I++){let E=_[I],L=x(E,!0);d(E,y.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,y.__data)}}function d(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function u(y,M,v,S){let b=y.value,_=M+"_"+v;if(Array.isArray(b)){S[_]===void 0&&(S[_]=[]);let w=S[_],I=!1;for(let E=0;E<b.length;E++)f(b[E],w,E)===!0&&(I=!0);return I}return f(b,S,_)}function f(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let S=M[v];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let M=y.uniforms,v=0,S=16;for(let _=0,w=M.length;_<w;_++){let I=Array.isArray(M[_])?M[_]:[M[_]];for(let E=0,L=I.length;E<L;E++){let F=I[E],N=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(M[_])||Array.isArray(F.value),V=v;for(let G=0,j=N.length;G<j;G++){let q=N[G],te=x(q,O),fe=v%S,Ee=fe%te.boundary,Qe=fe+Ee;v+=Ee,Qe!==0&&S-Qe<te.storage&&(v+=S-Qe),G===0&&(V=v),v+=te.storage}let Y=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Y((v-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let b=v%S;return b>0&&(v+=S-b),y.__size=v,y.__cache={},this}function x(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?_e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):_e("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let M=y.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:g}}var bA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function wA(){return ji===null&&(ji=new _n(bA,16,16,bs,Vn),ji.name="DFG_LUT",ji.minFilter=Dt,ji.magFilter=Dt,ji.wrapS=Bn,ji.wrapT=Bn,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var uh=class{constructor(e={}){let{canvas:t=bm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=bn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,m=new Set([Rc,Ec,fo]),g=new Set([bn,wn,Yr,sr,Tc,Ac]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,_=[],w=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,F=null,N=null,O=null,V=null;this._outputColorSpace=On;let Y=0,G=0,j=null,q=-1,te=null,fe=new mt,Ee=new mt,Qe=null,Z=new we(0),ye=0,Pe=t.width,Ve=t.height,Me=1,Ge=null,Nt=null,qe=new mt(0,0,Pe,Ve),at=new mt(0,0,Pe,Ve),gt=!1,ee=new Wi,ue=new Ba,oe=!1,Ie=!1,xe=new We,et=new C,ze=new mt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function _t(){return j===null?Me:1}let U=n;function Zt(A,D){return t.getContext(A,D)}let ct,Et,ce,kt,Xe,Ke,R,T,B,ie,K,he,pe,$,J,de,Le,P,X,se,ae,ve,Se;try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",be,!1),U===null){let D="webgl2";if(U=Zt(D,A),U===null)throw Zt(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(A){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ue("WebGLRenderer: "+A.message),A}function Ze(){ct=new Fw(U),ct.init(),ae=new g_(U,ct),Et=new Tw(U,ct,e,ae),ce=new gA(U,ct),Et.reversedDepthBuffer&&u&&ce.buffers.depth.setReversed(!0),N=U.createFramebuffer(),O=U.createFramebuffer(),V=U.createFramebuffer(),kt=new zw(U),Xe=new nA,Ke=new xA(U,ct,ce,Xe,Et,ae,kt),R=new Uw(E),T=new BM(U),ve=new bw(U,T),B=new Ow(U,T,kt,ve),ie=new Vw(U,B,T,ve,kt),P=new kw(U,Et,Ke),J=new Aw(Xe),K=new tA(E,R,ct,Et,ve,J),he=new MA(E,Xe),pe=new sA,$=new hA(ct),Le=new Sw(E,R,ce,ie,p,l),de=new mA(E,ie,Et),Se=new SA(U,kt,Et,ce),X=new ww(U,ct,kt),se=new Bw(U,ct,kt),kt.programs=K.programs,E.capabilities=Et,E.extensions=ct,E.properties=Xe,E.renderLists=pe,E.shadowMap=de,E.state=ce,E.info=kt}x!==bn&&(I=new Hw(x,t.width,t.height,o,i,r));let re=new Hm(E,U);this.xr=re,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=ct.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ct.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(A){A===void 0||A===Me||(Me=A,this.setSize(Pe,Ve,!1))},this.getSize=function(A){return A.set(Pe,Ve)},this.setSize=function(A,D,W=!0){if(re.isPresenting){_e("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=A,Ve=D,t.width=Math.floor(A*Me),t.height=Math.floor(D*Me),W===!0&&(t.style.width=A+"px",t.style.height=D+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,D)},this.getDrawingBufferSize=function(A){return A.set(Pe*Me,Ve*Me).floor()},this.setDrawingBufferSize=function(A,D,W){Pe=A,Ve=D,Me=W,t.width=Math.floor(A*W),t.height=Math.floor(D*W),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,D)},this.setEffects=function(A){if(x===bn){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let D=0;D<A.length;D++)if(A[D].isOutputPass===!0){_e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(fe)},this.getViewport=function(A){return A.copy(qe)},this.setViewport=function(A,D,W,z){A.isVector4?qe.set(A.x,A.y,A.z,A.w):qe.set(A,D,W,z),ce.viewport(fe.copy(qe).multiplyScalar(_t()).round())},this.getScissor=function(A){return A.copy(at)},this.setScissor=function(A,D,W,z){A.isVector4?at.set(A.x,A.y,A.z,A.w):at.set(A,D,W,z),ce.scissor(Ee.copy(at).multiplyScalar(_t()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(A){ce.setScissorTest(gt=A)},this.setOpaqueSort=function(A){Ge=A},this.setTransparentSort=function(A){Nt=A},this.getClearColor=function(A){return A.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(A=!0,D=!0,W=!0){let z=0;if(A){let k=!1;if(j!==null){let me=j.texture.format;k=m.has(me)}if(k){let me=j.texture.type,De=g.has(me),ge=Le.getClearColor(),Ae=Le.getClearAlpha(),ke=ge.r,Je=ge.g,pt=ge.b;De?(y[0]=ke,y[1]=Je,y[2]=pt,y[3]=Ae,U.clearBufferuiv(U.COLOR,0,y)):(M[0]=ke,M[1]=Je,M[2]=pt,M[3]=Ae,U.clearBufferiv(U.COLOR,0,M))}else z|=U.COLOR_BUFFER_BIT}D&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),I!==null&&I.dispose(),Le.dispose(),pe.dispose(),$.dispose(),Ke.dispose(),Xe.dispose(),R.dispose(),ie.dispose(),B.dispose(),ve.dispose(),Se.dispose(),K.dispose(),re.dispose(),re.removeEventListener("sessionstart",k0),re.removeEventListener("sessionend",V0),hr.stop()};function nt(A){A.preventDefault(),La("WebGLRenderer: Context Lost."),L=!0}function Oe(){La("WebGLRenderer: Context Restored."),L=!1;let A=kt.autoReset,D=de.enabled,W=de.autoUpdate,z=de.needsUpdate,k=de.type;Ze(),kt.autoReset=A,de.enabled=D,de.autoUpdate=W,de.needsUpdate=z,de.type=k}function be(A){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function st(A){let D=A.target;D.removeEventListener("dispose",st),$t(D)}function $t(A){_i(A),Xe.remove(A)}function _i(A){let D=Xe.get(A).programs;D!==void 0&&(D.forEach(function(W){K.releaseProgram(W)}),(A.isShaderMaterial||A.isNodeMaterial)&&K.releaseShaderCache(A))}this.renderBufferDirect=function(A,D,W,z,k,me){D===null&&(D=lt);let De=k.isMesh&&k.matrixWorld.determinantAffine()<0,ge=Sy(A,D,W,z,k);ce.setMaterial(z,De);let Ae=W.index,ke=1;if(z.wireframe===!0){if(Ae=B.getWireframeAttribute(W),Ae===void 0)return;ke=2}let Je=W.drawRange,pt=W.attributes.position,Fe=Je.start*ke,ht=(Je.start+Je.count)*ke;me!==null&&(Fe=Math.max(Fe,me.start*ke),ht=Math.min(ht,(me.start+me.count)*ke)),Ae!==null?(Fe=Math.max(Fe,0),ht=Math.min(ht,Ae.count)):pt!=null&&(Fe=Math.max(Fe,0),ht=Math.min(ht,pt.count));let Vt=ht-Fe;if(Vt<0||Vt===1/0)return;ve.setup(k,z,ge,W,Ae);let Pt,Rt=X;if(Ae!==null&&(Pt=T.get(Ae),Rt=se,Rt.setIndex(Pt)),k.isMesh)z.wireframe===!0?(ce.setLineWidth(z.wireframeLinewidth*_t()),Rt.setMode(U.LINES)):Rt.setMode(U.TRIANGLES);else if(k.isLine){let En=z.linewidth;En===void 0&&(En=1),ce.setLineWidth(En*_t()),k.isLineSegments?Rt.setMode(U.LINES):k.isLineLoop?Rt.setMode(U.LINE_LOOP):Rt.setMode(U.LINE_STRIP)}else k.isPoints?Rt.setMode(U.POINTS):k.isSprite&&Rt.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))Rt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let En=k._multiDrawStarts,Ne=k._multiDrawCounts,Un=k._multiDrawCount,yt=Ae?T.get(Ae).bytesPerElement:1,ur=Xe.get(z).currentProgram.getUniforms();for(let Rn=0;Rn<Un;Rn++)ur.setValue(U,"_gl_DrawID",Rn),Rt.render(En[Rn]/yt,Ne[Rn])}else if(k.isInstancedMesh)Rt.renderInstances(Fe,Vt,k.count);else if(W.isInstancedBufferGeometry){let En=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ne=Math.min(W.instanceCount,En);Rt.renderInstances(Fe,Vt,Ne)}else Rt.render(Fe,Vt)};function z0(A,D,W,z){F!==null&&A.isNodeMaterial&&F.setObject(z,A),oe===!0&&J.setState(A,W,!1),A.transparent===!0&&A.side===ti&&A.forceSinglePass===!1?(A.side=Ln,A.needsUpdate=!0,Uo(A,D,z),A.side=Ss,A.needsUpdate=!0,Uo(A,D,z),A.side=ti):Uo(A,D,z)}this.compile=function(A,D,W=null){W===null&&(W=A),F!==null&&F.renderStart(A,D,W),b=$.get(W),b.init(D),w.push(b),W.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),A!==W&&A.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),Ie=this.localClippingEnabled,oe=J.init(this.clippingPlanes,Ie),oe===!0&&J.setGlobalState(this.clippingPlanes,D),F!==null&&de.render(b.state.shadowsArray,W,D);let z=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let me=k.material;if(me)if(Array.isArray(me))for(let De=0;De<me.length;De++){let ge=me[De];z0(ge,W,D,k),z.add(ge)}else z0(me,W,D,k),z.add(me)}),b=w.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(A,D,W=null){let z=this.compile(A,D,W);return new Promise(k=>{function me(){if(z.forEach(function(De){let Ae=Xe.get(De).currentProgram;(Ae===void 0||Ae.isReady())&&z.delete(De)}),z.size===0){k(A);return}setTimeout(me,10)}ct.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let zf=null;function yy(A){zf&&zf(A)}function k0(){hr.stop()}function V0(){hr.start()}let hr=new a_;hr.setAnimationLoop(yy),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(A){zf=A,re.setAnimationLoop(A),A===null?hr.stop():hr.start()},re.addEventListener("sessionstart",k0),re.addEventListener("sessionend",V0),this.render=function(A,D){if(D!==void 0&&D.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(A,D);let W=re.enabled===!0&&re.isPresenting===!0,z=I!==null&&(j===null||W)&&I.begin(E,j);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(D),D=re.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,D,j),b=$.get(A,w.length),b.init(D),b.state.textureUnits=Ke.getTextureUnits(),w.push(b),xe.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?ue.setFromArrayCamera(D):ee.setFromProjectionMatrix(xe,Wn,D.reversedDepth),Ie=this.localClippingEnabled,oe=J.init(this.clippingPlanes,Ie),S=pe.get(A,_.length),S.init(),_.push(S),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let De=E.xr.getDepthSensingMesh();De!==null&&kf(De,D,-1/0,E.sortObjects)}kf(A,D,0,E.sortObjects),S.finish(),F!==null&&F.updateLights(b.state.lightsArray),E.sortObjects===!0&&S.sort(Ge,Nt),ft=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,ft&&Le.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),oe===!0&&J.beginShadows();let k=b.state.shadowsArray;if(de.render(k,A,D),oe===!0&&J.endShadows(),(z&&I.hasRenderPass())===!1){let De=S.opaque,ge=S.transmissive;if(b.setupLights(),D.isArrayCamera){let Ae=D.cameras;if(ge.length>0)for(let ke=0,Je=Ae.length;ke<Je;ke++){let pt=Ae[ke];H0(De,ge,A,pt)}ft&&Le.render(A);for(let ke=0,Je=Ae.length;ke<Je;ke++){let pt=Ae[ke];G0(S,A,pt,pt.viewport)}}else ge.length>0&&H0(De,ge,A,D),ft&&Le.render(A),G0(S,A,D)}j!==null&&G===0&&(Ke.updateMultisampleRenderTarget(j),Ke.updateRenderTargetMipmap(j)),z&&I.end(E),A.isScene===!0&&A.onAfterRender(E,A,D),ve.resetDefaultState(),q=-1,te=null,w.pop(),w.length>0?(b=w[w.length-1],Ke.setTextureUnits(b.state.textureUnits),oe===!0&&J.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,F!==null&&F.renderEnd()};function kf(A,D,W,z){if(A.visible===!1)return;if(A.layers.test(D.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(D);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let De=D.isArrayCamera?ue:ee;if(!A.frustumCulled||A.intersectsFrustum(De)){z&&ze.setFromMatrixPosition(A.matrixWorld).applyMatrix4(xe);let ge=ie.update(A),Ae=A.material;Ae.visible&&S.push(A,ge,Ae,W,ze.z,null,D)}}else if(A.isMesh||A.isLine||A.isPoints){let De=D.isArrayCamera?ue:ee;if(!A.frustumCulled||A.intersectsFrustum(De)){let ge=ie.update(A),Ae=A.material;if(z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ze.copy(A.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),ze.copy(ge.boundingSphere.center)),ze.applyMatrix4(A.matrixWorld).applyMatrix4(xe)),Array.isArray(Ae)){let ke=ge.groups;for(let Je=0,pt=ke.length;Je<pt;Je++){let Fe=ke[Je],ht=Ae[Fe.materialIndex];ht&&ht.visible&&S.push(A,ge,ht,W,ze.z,Fe,D)}}else Ae.visible&&S.push(A,ge,Ae,W,ze.z,null,D)}}}let me=A.children;for(let De=0,ge=me.length;De<ge;De++)kf(me[De],D,W,z)}function G0(A,D,W,z){let{opaque:k,transmissive:me,transparent:De}=A;b.setupLightsView(W),oe===!0&&J.setGlobalState(E.clippingPlanes,W),z&&ce.viewport(fe.copy(z)),k.length>0&&Lh(k,D,W),me.length>0&&Lh(me,D,W),De.length>0&&Lh(De,D,W),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function H0(A,D,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[z.id]===void 0){let Fe=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[z.id]=new jt(1,1,{generateMipmaps:!0,type:Fe?Vn:bn,minFilter:ni,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let me=b.state.transmissionRenderTarget[z.id],De=z.viewport||fe;me.setSize(De.z*E.transmissionResolutionScale,De.w*E.transmissionResolutionScale);let ge=E.getRenderTarget(),Ae=E.getActiveCubeFace(),ke=E.getActiveMipmapLevel();E.setRenderTarget(me),E.getClearColor(Z),ye=E.getClearAlpha(),ye<1&&E.setClearColor(16777215,.5),E.clear(),ft&&Le.render(W);let Je=E.toneMapping;E.toneMapping=Ii;let pt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),b.setupLightsView(z),oe===!0&&J.setGlobalState(E.clippingPlanes,z),Lh(A,W,z),Ke.updateMultisampleRenderTarget(me),Ke.updateRenderTargetMipmap(me),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let ht=0,Vt=D.length;ht<Vt;ht++){let Pt=D[ht],{object:Rt,geometry:En,material:Ne,group:Un}=Pt;if(Ne.side===ti&&Rt.layers.test(z.layers)){let yt=Ne.side;Ne.side=Ln,Ne.needsUpdate=!0,W0(Rt,W,z,En,Ne,Un),Ne.side=yt,Ne.needsUpdate=!0,Fe=!0}}Fe===!0&&(Ke.updateMultisampleRenderTarget(me),Ke.updateRenderTargetMipmap(me))}E.setRenderTarget(ge,Ae,ke),E.setClearColor(Z,ye),pt!==void 0&&(z.viewport=pt),E.toneMapping=Je}function Lh(A,D,W){let z=D.isScene===!0?D.overrideMaterial:null;for(let k=0,me=A.length;k<me;k++){let De=A[k],{object:ge,geometry:Ae,group:ke}=De,Je=De.material;Je.allowOverride===!0&&z!==null&&(Je=z),ge.layers.test(W.layers)&&W0(ge,D,W,Ae,Je,ke)}}function W0(A,D,W,z,k,me){F!==null&&k.isNodeMaterial&&F.setObject(A,k),A.onBeforeRender(E,D,W,z,k,me),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(E,D,W,z,A,me),k.transparent===!0&&k.side===ti&&k.forceSinglePass===!1?(k.side=Ln,k.needsUpdate=!0,E.renderBufferDirect(W,D,z,k,A,me),k.side=Ss,k.needsUpdate=!0,E.renderBufferDirect(W,D,z,k,A,me),k.side=ti):E.renderBufferDirect(W,D,z,k,A,me),A.onAfterRender(E,D,W,z,k,me)}function q0(A){let D=0;for(let W of A)W.texture!==null&&D++;return D}function Uo(A,D,W){D.isScene!==!0&&(D=lt);let z=Xe.get(A),k=b.state.lights,me=b.state.shadowsArray,De=k.state.version,ge=K.getParameters(A,k.state,me,D,W,b.state.lightProbeGridArray),Ae=K.getProgramCacheKey(ge),ke=z.programs;z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let Je=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;z.envMap=R.get(A.envMap||z.environment,Je),z.envMapRotation=z.environment!==null&&A.envMap===null?D.environmentRotation:A.envMapRotation,ke===void 0&&(A.addEventListener("dispose",st),ke=new Map,z.programs=ke,z.programVariants=new Map);let pt=ke.get(Ae);if(pt!==void 0){if(z.currentProgram===pt&&z.lightsStateVersion===De)return Y0(A,ge),pt}else ge.uniforms=K.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,W,ge),A.onBeforeCompile(ge,E),pt=K.acquireProgram(ge,Ae),ke.set(Ae,pt),z.uniforms=ge.uniforms;let Fe=z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Fe.clippingPlanes=J.uniform),Y0(A,ge),z.needsLights=wy(A),z.lightsStateVersion=De,z.needsLights&&(Fe.ambientLightColor.value=k.state.ambient,Fe.sunLights.value=k.state.sun,Fe.sunLightShadows.value=k.state.sunShadow,Fe.directionalLights.value=k.state.directional,Fe.directionalLightShadows.value=k.state.directionalShadow,Fe.spotLights.value=k.state.spot,Fe.spotLightShadows.value=k.state.spotShadow,Fe.rectAreaLights.value=k.state.rectArea,Fe.ltc_1.value=k.state.rectAreaLTC1,Fe.ltc_2.value=k.state.rectAreaLTC2,Fe.pointLights.value=k.state.point,Fe.pointLightShadows.value=k.state.pointShadow,Fe.hemisphereLights.value=k.state.hemi,Fe.sunShadowMatrix.value=k.state.sunShadowMatrix,Fe.sunShadowCascade.value=k.state.sunShadowCascade,Fe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Fe.spotLightMatrix.value=k.state.spotLightMatrix,Fe.spotLightMap.value=k.state.spotLightMap,Fe.pointShadowMatrix.value=k.state.pointShadowMatrix),z.numLightProbeGrids=q0(b.state.lightProbeGridArray),z.currentProgram=pt,z.uniformsList=null,pt}function My(A,D,W,z,k){let me=Xe.get(A),De=me.currentProgram.id+","+z+","+k,ge=me.programVariants.get(De);return ge===void 0?(ge=Uo(A,D,W),me.programVariants.set(De,ge)):(me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=z,me.toneMapping=k),ge}function X0(A){if(A.uniformsList===null){let D=A.currentProgram.getUniforms();A.uniformsList=yo.seqWithValue(D.seq,A.uniforms)}return A.uniformsList}function Y0(A,D){let W=Xe.get(A);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function Sy(A,D,W,z,k){D.isScene!==!0&&(D=lt),Ke.resetTextureUnits();let me=D.fog,De=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,ge=j===null?E.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ut.workingColorSpace,Ae=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,ke=R.get(z.envMap||De,Ae),Je=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pt=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Fe=!!W.morphAttributes.position,ht=!!W.morphAttributes.normal,Vt=!!W.morphAttributes.color,Pt=Ii;z.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Pt=E.toneMapping);let Rt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,En=Rt!==void 0?Rt.length:0,Ne=Xe.get(z),Un=b.state.lights;if(oe===!0&&(Ie===!0||A!==te)){let Ut=A===te&&z.id===q;J.setState(z,A,Ut)}let yt=!1,ur=!1;z.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Un.state.version||k.isBatchedMesh&&Ne.batching===!1||!k.isBatchedMesh&&Ne.batching===!0||k.isBatchedMesh&&Ne.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Ne.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Ne.instancing===!1||!k.isInstancedMesh&&Ne.instancing===!0||k.isSkinnedMesh&&Ne.skinning===!1||!k.isSkinnedMesh&&Ne.skinning===!0||k.isInstancedMesh&&Ne.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ne.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ne.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ne.instancingMorph===!1&&k.morphTexture!==null||Ne.envMap!==ke||z.fog===!0&&Ne.fog!==me||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==J.numPlanes||Ne.numIntersection!==J.numIntersection)||Ne.vertexAlphas!==Je||Ne.vertexTangents!==pt||Ne.morphTargets!==Fe||Ne.morphNormals!==ht||Ne.morphColors!==Vt||Ne.morphTargetsCount!==En||Ne.numLightProbeGrids!==q0(b.state.lightProbeGridArray)?yt=!0:(Ne.outputColorSpace!==ge||Ne.toneMapping!==Pt)&&(ur=!0):(yt=!0,Ne.__version=z.version);let Rn=Ne.currentProgram;(yt===!0||ur===!0)&&(Rn=ur===!0?My(z,D,k,ge,Pt):Uo(z,D,k),F&&z.isNodeMaterial&&F.onUpdateProgram(z,Rn,Ne));let Dh=!1,Ds=!1,dr=!1,xt=Rn.getUniforms(),un=Ne.uniforms;if(ce.useProgram(Rn.program)&&(Dh=!0,Ds=!0,dr=!0),z.id!==q&&(q=z.id,Ds=!0),Dh||te!==A){ce.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),xt.setValue(U,"projectionMatrix",A.projectionMatrix),xt.setValue(U,"viewMatrix",A.matrixWorldInverse);let sn=xt.map.cameraPosition;sn!==void 0&&sn.setValue(U,et.setFromMatrixPosition(A.matrixWorld)),Et.logarithmicDepthBuffer&&xt.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&xt.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),te!==A&&(te=A,Ds=!0,dr=!0)}if(Ne.needsLights&&(Un.state.sunShadowMap.length>0&&xt.setValue(U,"sunShadowMap",Un.state.sunShadowMap,Ke),Un.state.directionalShadowMap.length>0&&xt.setValue(U,"directionalShadowMap",Un.state.directionalShadowMap,Ke),Un.state.spotShadowMap.length>0&&xt.setValue(U,"spotShadowMap",Un.state.spotShadowMap,Ke),Un.state.pointShadowMap.length>0&&xt.setValue(U,"pointShadowMap",Un.state.pointShadowMap,Ke)),k.isSkinnedMesh){xt.setOptional(U,k,"bindMatrix"),xt.setOptional(U,k,"bindMatrixInverse");let Ut=k.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),xt.setValue(U,"boneTexture",Ut.boneTexture,Ke))}k.isBatchedMesh&&(xt.setOptional(U,k,"batchingTexture"),xt.setValue(U,"batchingTexture",k._matricesTexture,Ke),xt.setOptional(U,k,"batchingIdTexture"),xt.setValue(U,"batchingIdTexture",k._indirectTexture,Ke),xt.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&xt.setValue(U,"batchingColorTexture",k._colorsTexture,Ke));let yi=W.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&P.update(k,W,Rn),(Ds||Ne.receiveShadow!==k.receiveShadow)&&(Ne.receiveShadow=k.receiveShadow,xt.setValue(U,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(un.envMapIntensity.value=D.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=wA()),Ds){if(xt.setValue(U,"toneMappingExposure",E.toneMappingExposure),Ne.needsLights&&by(un,dr),me&&z.fog===!0&&he.refreshFogUniforms(un,me),he.refreshMaterialUniforms(un,z,Me,Ve,b.state.transmissionRenderTarget[A.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Ut=v,sn=0;for(let Fi of b.state.lightProbeGridArray)Fi.texture!==null&&(Ut.textures[sn]=Fi.texture,Ut.min[sn]=Fi.boundingBox.min,Ut.max[sn]=Fi.boundingBox.max,Ut.resolution[sn]=Fi.resolution,Ut.intensity[sn]=Fi.intensity,sn++);for(let Fi in Ut)Ut[Fi].length=sn;un.probesSH.value=Ut.textures,un.probesMin.value=Ut.min,un.probesMax.value=Ut.max,un.probesResolution.value=Ut.resolution,un.probesIntensity.value=Ut.intensity}yo.upload(U,X0(Ne),un,Ke)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(yo.upload(U,X0(Ne),un,Ke),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&xt.setValue(U,"center",k.center),xt.setValue(U,"modelViewMatrix",k.modelViewMatrix),xt.setValue(U,"normalMatrix",k.normalMatrix),xt.setValue(U,"modelMatrix",k.matrixWorld),z.uniformsGroups!==void 0){let Ut=z.uniformsGroups;for(let sn=0,Fi=Ut.length;sn<Fi;sn++){let $0=Ut[sn];Se.update($0,Rn),Se.bind($0,Rn)}}return Rn}function by(A,D){A.ambientLightColor.needsUpdate=D,A.sunLights.needsUpdate=D,A.sunLightShadows.needsUpdate=D,A.directionalLights.needsUpdate=D,A.directionalLightShadows.needsUpdate=D,A.pointLights.needsUpdate=D,A.pointLightShadows.needsUpdate=D,A.spotLights.needsUpdate=D,A.spotLightShadows.needsUpdate=D,A.rectAreaLights.needsUpdate=D,A.hemisphereLights.needsUpdate=D}function wy(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(A,D,W){let z=Xe.get(A);z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Xe.get(A.texture).__webglTexture=D,Xe.get(A.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,D){let W=Xe.get(A);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(A,D=0,W=0){j=A,Y=D,G=W;let z=null,k=!1,me=!1;if(A){let ge=Xe.get(A);if(ge.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(U.FRAMEBUFFER,ge.__webglFramebuffer),fe.copy(A.viewport),Ee.copy(A.scissor),Qe=A.scissorTest,ce.viewport(fe),ce.scissor(Ee),ce.setScissorTest(Qe),q=-1;return}else if(ge.__webglFramebuffer===void 0)Ke.setupRenderTarget(A);else if(ge.__hasExternalTextures)Ke.rebindTextures(A,Xe.get(A.texture).__webglTexture,Xe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Je=A.depthTexture;if(ge.__boundDepthTexture!==Je){if(Je!==null&&Xe.has(Je)&&(A.width!==Je.image.width||A.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(A)}}let Ae=A.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(me=!0);let ke=Xe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ke[D])?z=ke[D][W]:z=ke[D],k=!0):A.samples>0&&Ke.useMultisampledRTT(A)===!1?z=Xe.get(A).__webglMultisampledFramebuffer:Array.isArray(ke)?z=ke[W]:z=ke,fe.copy(A.viewport),Ee.copy(A.scissor),Qe=A.scissorTest}else fe.copy(qe).multiplyScalar(Me).round(),Ee.copy(at).multiplyScalar(Me).round(),Qe=gt;if(W!==0&&(z=N),ce.bindFramebuffer(U.FRAMEBUFFER,z)&&ce.drawBuffers(A,z),ce.viewport(fe),ce.scissor(Ee),ce.setScissorTest(Qe),k){let ge=Xe.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,ge.__webglTexture,W)}else if(me){let ge=D;for(let Ae=0;Ae<A.textures.length;Ae++){let ke=Xe.get(A.textures[Ae]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ae,ke.__webglTexture,W,ge)}}else if(A!==null&&W!==0){let ge=Xe.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ge.__webglTexture,W)}q=-1};function Z0(A){let D=Xe.get(A);return(D.__readFormat!==A.format||D.__readType!==A.type)&&(D.__readFormat=A.format,D.__readType=A.type,D.__formatReadable=Et.textureFormatReadable(A.format),D.__typeReadable=Et.textureTypeReadable(A.type)),D}this.readRenderTargetPixels=function(A,D,W,z,k,me,De,ge=0){if(!(A&&A.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Xe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let ke=ce.getBoundFramebuffer(U.READ_FRAMEBUFFER);ce.bindFramebuffer(U.READ_FRAMEBUFFER,Ae);try{let Je=A.textures[ge],pt=Je.format,Fe=Je.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ge);let ht=Z0(Je);if(ht.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=A.width-z&&W>=0&&W<=A.height-k&&U.readPixels(D,W,z,k,ae.convert(pt),ae.convert(Fe),me)}finally{ce.bindFramebuffer(U.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(A,D,W,z,k,me,De,ge=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Xe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(D>=0&&D<=A.width-z&&W>=0&&W<=A.height-k){let ke=ce.getBoundFramebuffer(U.READ_FRAMEBUFFER);ce.bindFramebuffer(U.READ_FRAMEBUFFER,Ae);let Je=A.textures[ge],pt=Je.format,Fe=Je.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ge);let ht=Z0(Je);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Vt),U.bufferData(U.PIXEL_PACK_BUFFER,me.byteLength,U.STREAM_READ),U.readPixels(D,W,z,k,ae.convert(pt),ae.convert(Fe),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(U.READ_FRAMEBUFFER,ke);let Pt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Av(U,Pt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Vt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,me),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Vt),U.deleteSync(Pt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,D=null,W=0){let z=Math.pow(2,-W),k=Math.floor(A.image.width*z),me=Math.floor(A.image.height*z),De=D!==null?D.x:0,ge=D!==null?D.y:0;Ke.setTexture2D(A,0),ce.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,De,ge,k,me),ce.unbindTexture()},this.copyTextureToTexture=function(A,D,W=null,z=null,k=0,me=0){let De,ge,Ae,ke,Je,pt,Fe,ht,Vt,Pt=A.isCompressedTexture?A.mipmaps[me]:A.image;if(W!==null)De=W.max.x-W.min.x,ge=W.max.y-W.min.y,Ae=W.isBox3?W.max.z-W.min.z:1,ke=W.min.x,Je=W.min.y,pt=W.isBox3?W.min.z:0;else{let xt=Math.pow(2,-k);De=Math.floor(A.width*xt),ge=Math.floor(A.height*xt),A.isDataArrayTexture?Ae=Pt.depth:A.isData3DTexture?Ae=Math.floor(Pt.depth*xt):Ae=1,ke=0,Je=0,pt=0}z!==null?(Fe=z.x,ht=z.y,Vt=z.z):(Fe=0,ht=0,Vt=0);let Rt=ae.convert(D.format),En=ae.convert(D.type),Ne;D.isData3DTexture?(Ke.setTexture3D(D,0),Ne=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ke.setTexture2DArray(D,0),Ne=U.TEXTURE_2D_ARRAY):(Ke.setTexture2D(D,0),Ne=U.TEXTURE_2D),ce.activeTexture(U.TEXTURE0),ce.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),ce.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ce.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let Un=ce.getParameter(U.UNPACK_ROW_LENGTH),yt=ce.getParameter(U.UNPACK_IMAGE_HEIGHT),ur=ce.getParameter(U.UNPACK_SKIP_PIXELS),Rn=ce.getParameter(U.UNPACK_SKIP_ROWS),Dh=ce.getParameter(U.UNPACK_SKIP_IMAGES);ce.pixelStorei(U.UNPACK_ROW_LENGTH,Pt.width),ce.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Pt.height),ce.pixelStorei(U.UNPACK_SKIP_PIXELS,ke),ce.pixelStorei(U.UNPACK_SKIP_ROWS,Je),ce.pixelStorei(U.UNPACK_SKIP_IMAGES,pt);let Ds=A.isDataArrayTexture||A.isData3DTexture,dr=D.isDataArrayTexture||D.isData3DTexture;if(A.isDepthTexture){let xt=Xe.get(A),un=Xe.get(D),yi=Xe.get(xt.__renderTarget),Ut=Xe.get(un.__renderTarget);ce.bindFramebuffer(U.READ_FRAMEBUFFER,yi.__webglFramebuffer),ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let sn=0;sn<Ae;sn++)Ds&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.get(A).__webglTexture,k,pt+sn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.get(D).__webglTexture,me,Vt+sn)),U.blitFramebuffer(ke,Je,ke+De,Je+ge,Fe,ht,Fe+De,ht+ge,U.DEPTH_BUFFER_BIT,U.NEAREST);ce.bindFramebuffer(U.READ_FRAMEBUFFER,null),ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(k!==0||A.isRenderTargetTexture||Xe.has(A)){let xt=Xe.get(A),un=Xe.get(D);ce.bindFramebuffer(U.READ_FRAMEBUFFER,O),ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let yi=0;yi<Ae;yi++)Ds?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xt.__webglTexture,k,pt+yi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xt.__webglTexture,k),dr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,un.__webglTexture,me,Vt+yi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,un.__webglTexture,me),k!==0?U.blitFramebuffer(ke,Je,ke+De,Je+ge,Fe,ht,Fe+De,ht+ge,U.COLOR_BUFFER_BIT,U.NEAREST):dr?U.copyTexSubImage3D(Ne,me,Fe,ht,Vt+yi,ke,Je,De,ge):U.copyTexSubImage2D(Ne,me,Fe,ht,ke,Je,De,ge);ce.bindFramebuffer(U.READ_FRAMEBUFFER,null),ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else dr?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Ne,me,Fe,ht,Vt,De,ge,Ae,Rt,En,Pt.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Ne,me,Fe,ht,Vt,Pt.width,Pt.height,Ae,Rt,Pt.data):U.texSubImage3D(Ne,me,Fe,ht,Vt,De,ge,Ae,Rt,En,Pt):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,me,Fe,ht,De,ge,Rt,En,Pt.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,me,Fe,ht,Pt.width,Pt.height,Rt,Pt.data):U.texSubImage2D(U.TEXTURE_2D,me,Fe,ht,De,ge,Rt,En,Pt);ce.pixelStorei(U.UNPACK_ROW_LENGTH,Un),ce.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yt),ce.pixelStorei(U.UNPACK_SKIP_PIXELS,ur),ce.pixelStorei(U.UNPACK_SKIP_ROWS,Rn),ce.pixelStorei(U.UNPACK_SKIP_IMAGES,Dh),me===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Ne),ce.unbindTexture()},this.initRenderTarget=function(A){Xe.get(A).__webglFramebuffer===void 0&&Ke.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ke.setTextureCube(A,0):A.isData3DTexture?Ke.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ke.setTexture2DArray(A,0):Ke.setTexture2D(A,0),ce.unbindTexture()},this.resetState=function(){Y=0,G=0,j=null,ce.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var TA=document.querySelector("#ice"),cn=new uh({canvas:TA,powerPreference:"high-performance",antialias:!1});cn.outputColorSpace=Ws;cn.autoClear=!1;cn.setClearColor(0,0);var tn=new Ys,fh=new Ys,en=new Yt(30,1,.1,260),AA=(()=>{let e=new Uint8Array(262144),t=11,n=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<4;r++){let a=new Float32Array(65536);for(let c=4<<(r>>1),h=1;c<=128;c*=2,h*=r%2?.62:.48){let d=Float32Array.from({length:c*c},n);for(let u=0;u<256;u++)for(let f=0;f<256;f++){let[p,x]=[f/256*c,u/256*c],[m,g]=[Math.floor(p),Math.floor(x)],[y,M]=[p-m,x-g].map(S=>S*S*(3-2*S)),v=(S,b)=>d[b%c*c+S%c];a[u*256+f]+=h*((v(m,g)*(1-y)+v(m+1,g)*y)*(1-M)+(v(m,g+1)*(1-y)+v(m+1,g+1)*y)*M)}}let[o,l]=[9,-9];for(let c of a)[o,l]=[Math.min(o,c),Math.max(l,c)];a.forEach((c,h)=>e[h*4+r]=255*(c-o)/(l-o))}let i=new _n(e,256,256);return i.wrapS=i.wrapT=Hs,i.magFilter=Dt,i.minFilter=ni,i.generateMipmaps=!0,i.anisotropy=8,i.needsUpdate=!0,i})(),wf=s=>new jt(4,4,{type:Vn,...s}),_f=2048,v_=new jt(_f,_f,{depthTexture:new Xn(_f,_f,wn),format:Zr,type:bn}),qm=new jt(512,512,{type:Vn,depthBuffer:!1,generateMipmaps:!0,minFilter:ni}),To=wf({samples:4,depthTexture:new Xn(4,4,wn)}),dh=wf({depthTexture:new Xn(4,4,wn)}),bf=wf({depthBuffer:!1}),ar=[0,1,2,3,4,5].map(()=>wf({depthBuffer:!1})),Tt={time:{value:0},noise:{value:AA},eye:{value:en.position},sun:{value:new C(.5,.62,-.62).normalize()},sunIs:{value:new we(.98,.93,.84)},skyHigh:{value:new we(.13,.33,.54)},skyLow:{value:new we(1.02,1.07,1.1)},land:{value:new mt(1,0,0,0)},haze:{value:1},steep:{value:new Q(1.55,.1)},darkMap:{value:v_.depthTexture},darkFrom:{value:new We},darkWide:{value:15},caustics:{value:qm.texture},coinIn:{value:new We},coinSun:{value:new C(0,1,0)},coinLow:{value:-.25},coinIs:{value:0}},ws=`
uniform vec2 steep; uniform float time, haze, darkWide, coinLow, coinIs;
uniform sampler2D noise, darkMap, caustics;
uniform vec3 eye, sun, sunIs, skyHigh, skyLow, coinSun;
uniform vec4 land;
uniform mat4 darkFrom, coinIn;
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float edgeOn(float c){ c = 1. - clamp(c, 0., 1.); return c * c * c * c * c; }
vec3 skyAt(vec3 d){
  float y = max(d.y, 0.);
  vec3 c = mix(skyLow, skyHigh, 1. - exp(-y * steep.x));
  vec2 s = d.xz / (d.y + .22);
  float cloud = smoothstep(.45, .95, texture2D(noise, s * .055 + time * .0011).r * .62 + texture2D(noise, s * .17 - time * .0016).b * .38);
  c = mix(c, skyLow * 1.03, cloud * .8 * smoothstep(.02, .3, y));
  float a = max(dot(d, sun), 0.);
  return c + sunIs * (pow(a, 7.) * steep.y + pow(a, 90.) * .30);
}
/** The sun through a map of shadows: hard where a thing touches the ground, softer the farther it is. */
float sunAt(vec3 p, vec3 n){
  vec4 q = darkFrom * vec4(p + n * .035, 1.);
  vec3 u = q.xyz * .5 + .5;
  if (u.x < .002 || u.y < .002 || u.x > .998 || u.y > .998 || u.z > 1.) return 1.;
  float spin = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2832, near = 0., found = 0.;
  mat2 turn = mat2(cos(spin), sin(spin), -sin(spin), cos(spin));
  for (int i = 0; i < 12; i++) {
    float r = (float(i) + .5) / 12., a = float(i) * 2.39996;
    float z = texture2D(darkMap, u.xy + turn * vec2(cos(a), sin(a)) * r * (.17 / darkWide)).r;
    if (z < u.z - .0004) { near += z; found += 1.; }
  }
  float gap = found > .5 ? (u.z - near / found) * 60. : .0;
  float wide = max(clamp(gap * .042, .010, .30) * .5 / darkWide, .0006), sum = 0.;
  // In the open a few looks are enough.
  int many = found > .5 ? 20 : 5;
  for (int i = 0; i < many; i++) {
    float r = sqrt((float(i) + .5) / float(many)), a = float(i) * 2.39996 + 1.;
    sum += step(u.z - .0004, texture2D(darkMap, u.xy + turn * vec2(cos(a), sin(a)) * r * wide).r);
  }
  return sum / float(many);
}
/** What the ice leaves of the sun, and where it throws it. */
vec3 throughIce(vec3 p){
  if (coinIs < .001) return vec3(1.);
  vec3 q = (coinIn * vec4(p, 1.)).xyz;
  if (q.y > .1) return vec3(1.);
  vec2 at = (q.xz - coinSun.xz / coinSun.y * (q.y - coinLow)) / 5.2 + .5;
  if (at.x < 0. || at.y < 0. || at.x > 1. || at.y > 1.) return vec3(1.);
  vec4 c = textureLod(caustics, at, .6);
  return mix(vec3(1.), c.rgb + (1. - min(c.a, 1.)), coinIs);
}
vec3 skyOn(vec3 n){
  vec3 above = mix(skyLow, skyHigh, .55) * .56;
  vec3 below = mix(vec3(.62,.66,.70), vec3(.30,.30,.20), land.y * (1. - land.x));
  return mix(below, above, n.y * .5 + .5);
}
vec3 mist(vec3 c, vec3 p){
  vec3 v = p - eye; float far = length(v);
  float a = 1. - exp(-pow(far * .0135 * haze, 1.7));
  a = clamp(a, 0., 1.);
  vec3 d = v / far;
  return mix(c, skyAt(vec3(d.x, .0, d.z)) , a);
}`,Wm=new Ot(new qi(2,2));Wm.frustumCulled=!1;var EA=new Zi(-1,1,1,-1,0,1),RA="varying vec2 at; void main(){ at = uv; gl_Position = vec4(position.xy, 0., 1.); }",Tf=(s,e,t={})=>new Mn({uniforms:s,vertexShader:RA,fragmentShader:e,depthTest:!1,depthWrite:!1,...t}),yf=(s,e)=>{Wm.material=s,cn.setRenderTarget(e),cn.render(Wm,EA)},Xm={value:new We},fi={behind:{value:To.texture},behindDeep:{value:To.depthTexture},view:{value:new We},size:{value:new Q(1,1)}},CA=Tf({...Tt,from:{value:To.texture},deep:{value:To.depthTexture},back:Xm},`${ws}
uniform sampler2D from, deep; uniform mat4 back; varying vec2 at;
void main(){ float z = texture2D(deep, at).r; gl_FragColor = texture2D(from, at); gl_FragDepth = z; }`,{depthTest:!0,depthWrite:!0,depthFunc:Rr}),Ym=new Ot(new qi(2,2),new Mn({uniforms:{...Tt,back:Xm},vertexShader:"varying vec2 at; void main(){ at = uv; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:`${ws} uniform mat4 back; varying vec2 at; void main(){ vec4 p = back * vec4(at * 2. - 1., 1., 1.); gl_FragColor = vec4(skyAt(normalize(p.xyz / p.w - eye)), 1.); }`,depthWrite:!1,depthFunc:xs}));Ym.frustumCulled=!1;Ym.renderOrder=100;tn.add(Ym);var Ts={focus:{value:5},wide:{value:1},bright:{value:1},white:{value:0},warm:{value:0},rich:{value:0},bloom:{value:1}},IA=Tf({from:{value:dh.texture},deep:{value:dh.depthTexture},near:{value:.1},far:{value:260},size:fi.size,...Ts},`
uniform sampler2D from, deep; uniform vec2 size; uniform float near, far, focus, wide; varying vec2 at;
float away(vec2 p){ float z = textureLod(deep, p, 0.).r * 2. - 1.; return 2. * near * far / (far + near - z * (far - near)); }
float blur(float d){ return clamp((1. / focus - 1. / d) * wide * 30., -14., 14.) * size.y / 800.; }
void main(){
  float d = away(at), own = blur(d), most = 14. * size.y / 800.;
  float reach = max(abs(own), 0.);
  // What is in front and out of focus runs over its edge.
  for (int i = 0; i < 6; i++) { float a = float(i) * 1.047; float b = blur(away(at + vec2(cos(a), sin(a)) * most * .7 / size)); if (b < 0.) reach = max(reach, -b); }
  vec3 sum = textureLod(from, at, 0.).rgb; float all = 1.;
  if (reach > .6) for (int i = 0; i < 40; i++) {
    float r = sqrt((float(i) + .5) / 40.) * reach, a = float(i) * 2.39996;
    vec2 p = at + vec2(cos(a), sin(a)) * r / size;
    float e = away(p), b = abs(blur(e));
    float w = e > d ? min(b, abs(own) * 1.5) : b;
    w = smoothstep(r - 1., r + 1., w);
    vec3 s = min(textureLod(from, p, 0.).rgb, vec3(7.)); w *= 1. + .3 * max(s.r, s.b);
    sum += s * w; all += w;
  }
  gl_FragColor = vec4(sum / all, 1.);
}`),Mf=Tf({from:{value:null},way:{value:new Q},low:{value:0}},`uniform sampler2D from; uniform vec2 way; uniform float low; varying vec2 at;
void main(){ vec3 c = vec3(0.); float n = 0.; for (int i = -6; i <= 6; i++) { float w = exp(-float(i * i) / 12.); vec3 s = texture2D(from, at + way * float(i)).rgb; if (low > 0.) s *= smoothstep(low, low + 1.2, max(s.r, max(s.g, s.b))); c += min(s, vec3(9.)) * w; n += w; } gl_FragColor = vec4(c / n, 1.); }`),PA=Tf({from:{value:bf.texture},a:{value:ar[1].texture},b:{value:ar[3].texture},c:{value:ar[5].texture},time:Tt.time,size:fi.size,...Ts},`
uniform sampler2D from, a, b, c; uniform vec2 size; uniform float time, bright, white, warm, rich, bloom; varying vec2 at;
vec3 seen(vec2 p){ return textureLod(from, p, 0.).rgb; }
float luma(vec3 c){ return dot(c / (1. + c), vec3(.3, .59, .11)); }
/** Smooths the edges that were found by rays. */
vec3 smoothed(){
  vec2 px = 1. / size; vec3 m = seen(at);
  float l = luma(m), nw = luma(seen(at + px * vec2(-.5,-.5))), ne = luma(seen(at + px * vec2(.5,-.5))), sw = luma(seen(at + px * vec2(-.5,.5))), se = luma(seen(at + px * vec2(.5,.5)));
  float low = min(l, min(min(nw, ne), min(sw, se))), high = max(l, max(max(nw, ne), max(sw, se)));
  if (high - low < .035) return m;
  vec2 d = vec2(-((nw + ne) - (sw + se)), (nw + sw) - (ne + se));
  d = clamp(d / (min(abs(d.x), abs(d.y)) + .02), -6., 6.) * px;
  vec3 one = .5 * (seen(at + d * -.1667) + seen(at + d * .1667)), two = one * .5 + .25 * (seen(at - d * .5) + seen(at + d * .5));
  float t = luma(two); return t < low || t > high ? one : two;
}
void main(){
  vec3 x = smoothed();
  x += (texture2D(a, at).rgb * .10 + texture2D(b, at).rgb * .13 + texture2D(c, at).rgb * .16) * bloom;
  vec2 d = at - vec2(.5, .53); x *= 1. - dot(d, d) * .30;
  x *= bright;
  // High key: whites stay white and roll off late.
  x = x * (1. + x * .055) / (1. + x * .60) * 1.52;
  x = pow(clamp(x, 0., 1.), vec3(1. / 2.2));
  x = mix(x, x * x * (3. - 2. * x), .30);
  x = mix(x, x * vec3(1.03, 1., .95), warm);
  x = clamp(mix(vec3(dot(x, vec3(.3, .59, .11))), x, 1. + .24 * rich) * (1. - .02 * rich), 0., 1.); x = mix(x, x * x * (3. - 2. * x), .22 * rich);
  x = mix(x, vec3(1.), white);
  float g = fract(sin(dot(gl_FragCoord.xy + fract(time * 7.) * 91., vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(x + g * .016, 1.);
}`);function __({W:s,H:e,ratio:t}){cn.setPixelRatio(t),cn.setSize(s,e,!1);let[n,i]=[Math.round(s*t),Math.round(e*t)];for(let r of[To,dh,bf])r.setSize(n,i);ar.forEach((r,a)=>r.setSize(Math.max(1,n>>2+(a>>1)*1.5),Math.max(1,i>>2+(a>>1)*1.5))),fi.size.value.set(n,i),en.aspect=s/e}var rr=new Zi(-1,1,1,-1,0,60),wo={at:new C(0,0,-5),wide:15},Tn=(s,e,t={},n={})=>{let i={...Tt,...t},{cut:r,...a}=n,o=new Mn({uniforms:i,vertexShader:s,fragmentShader:`${ws}
${e}`,...a});return o.shadow=new Mn({uniforms:i,vertexShader:s,fragmentShader:r??"void main(){ gl_FragColor = vec4(1.); }",side:ti}),o},Sf=[],LA=0;function DA(){let s=wo.wide;Object.assign(rr,{left:-s,right:s,top:s,bottom:-s}),rr.position.copy(wo.at).addScaledVector(Tt.sun.value,30),rr.lookAt(wo.at),rr.updateProjectionMatrix(),rr.updateMatrixWorld(),Tt.darkWide.value=s,Tt.darkFrom.value.multiplyMatrices(rr.projectionMatrix,rr.matrixWorldInverse),Sf.length=0,tn.traverseVisible(e=>e.isMesh&&Sf.push([e,e.material]));for(let[e,t]of Sf)t.shadow&&!e.userData.noShadow?e.material=t.shadow:e.visible=!1;cn.setRenderTarget(v_),cn.clear(),cn.render(tn,rr);for(let[e,t]of Sf)e.material=t,e.visible=!0}function y_(s){en.updateProjectionMatrix(),en.updateMatrixWorld(),Xm.value.multiplyMatrices(en.matrixWorld,en.projectionMatrixInverse),fi.view.value.multiplyMatrices(en.projectionMatrix,en.matrixWorldInverse),LA++%2===0&&DA(),s?.(cn),cn.setRenderTarget(To),cn.clear(),cn.render(tn,en),cn.setRenderTarget(dh),cn.clear(),yf(CA,dh),cn.render(fh,en),yf(IA,bf);let e=bf.texture;for(let t=0;t<6;t++)Mf.uniforms.from.value=e,Mf.uniforms.low.value=t?0:1.75,Mf.uniforms.way.value.set(t%2?0:1/ar[t].width,t%2?1/ar[t].height:0),yf(Mf,ar[t]),e=ar[t].texture;yf(PA,null)}var Wt=lg(),Zm=new Uint16Array(57600*2),$m=new H.DataTexture(Zm,240,240,H.RGFormat,H.HalfFloatType);Object.assign($m,{magFilter:H.LinearFilter,minFilter:H.LinearFilter});var M_=-1;function b_(){if(M_===Wt.changed)return;M_=Wt.changed;let s=H.DataUtils.toHalfFloat;for(let e=0;e<57600;e++)Zm[e*2]=s(Wt.top[e]),Zm[e*2+1]=s(Wt.bot[e]);$m.needsUpdate=!0}var pn={field:{value:$m},coinOut:{value:new H.Matrix4},kept:{value:0},light:{value:0},shine:{value:1},glint:{value:-1},star:{value:new H.TextureLoader().load("star.webp")}},w_=`
uniform sampler2D field;
const float L = ${1.5.toFixed(2)};
vec2 at_(vec2 p){ return texture2D(field, p / (2. * L) + .5).rg; }
/** The field without corners between its cells. */
vec2 round_(vec2 p){
  vec2 u = (p / (2. * L) + .5) * ${240}. - .5, i = floor(u), f = u - i;
  vec2 w0 = (1. - f) * (1. - f) * (1. - f) / 6., w1 = (4. - 6. * f * f + 3. * f * f * f) / 6., w3 = f * f * f / 6., w2 = 1. - w0 - w1 - w3;
  vec2 g0 = w0 + w1, g1 = w2 + w3, a = i - 1. + w1 / g0 + .5, b = i + 1. + w3 / g1 + .5;
  #define S(x, y) texture2D(field, vec2(x, y) / ${240}.).rg
  return (S(a.x, a.y) * g0.x + S(b.x, a.y) * g1.x) * g0.y + (S(a.x, b.y) * g0.x + S(b.x, b.y) * g1.x) * g1.y;
}
vec3 normalAt(vec2 p, bool isTop){
  const vec2 e = vec2(.0125, 0.);
  vec2 x = round_(p + e.xy) - round_(p - e.xy), y = round_(p + e.yx) - round_(p - e.yx);
  return isTop ? normalize(vec3(-x.r, .025, -y.r)) : normalize(vec3(-x.g, -.025, -y.g));
}`,ii=new H.Mesh(new H.BoxGeometry(1.5*2,.74,1.5*2),new H.ShaderMaterial({uniforms:{...Tt,...fi,...pn},side:H.BackSide,depthWrite:!0,transparent:!0,vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`${ws}${w_}
varying vec3 p;
uniform sampler2D behind, star; uniform mat4 view, coinOut; uniform float kept, light, shine, glint;
/** Where a ray is: below zero inside of the ice. */
float inside(vec3 q){ vec2 h = at_(q.xz); return max(q.y - h.r, -h.g - q.y); }
vec3 around(vec3 d){
  vec3 w = normalize(mat3(coinOut) * d);
  vec3 c = skyAt(w);
  // Photographers of glass put something dark beside the lens. Here it is the deep blue behind the one who looks.
  vec2 to = normalize(eye.xz + vec2(.001));
  float card = smoothstep(-.25, .75, dot(normalize(w.xz + 1e-4), to)) * smoothstep(.95, .1, abs(w.y));
  vec3 deep = mix(vec3(.035, .115, .165), vec3(.05, .075, .17), kept);
  c = mix(c, deep, card * .93);
  c = mix(c, vec3(.55, .66, .72), smoothstep(.0, -.5, w.y) * .55);
  return c + sunIs * smoothstep(.9975, .9992, dot(w, sun)) * 26.;
}
/** What lies behind the ice in this direction: the palm, out of the picture that is already there, or the open sky. */
vec3 beyond(vec3 q, vec3 d){
  float low = coinLow - .015;
  if (d.y < -.03) {
    float t = (low - q.y) / d.y; vec3 g = q + d * max(t, 0.);
    if (length(g.xz) < 5.) {
      vec4 s = view * (coinOut * vec4(g, 1.)); vec2 u = s.xy / s.w * .5 + .5;
      vec2 in_ = smoothstep(vec2(0.), vec2(.04), u) * smoothstep(vec2(1.), vec2(.96), u);
      return mix(vec3(.7, .72, .74), texture2D(behind, u).rgb, in_.x * in_.y);
    }
  }
  return around(d);
}
float h3(vec3 q){ return hash(q.xz * 7.13 + q.y * 3.71 + 1.7); }
/** Bubbles on the way from a to a + d * len. */
vec4 bubbles(vec3 a, vec3 d, float len){
  vec4 sum = vec4(0.);
  vec3 cell = vec3(9e9);
  for (int i = 0; i < 16; i++) {
    float t = (float(i) + .5) / 16. * len; vec3 q = a + d * t;
    vec3 k = floor(q / vec3(.105, .16, .105));
    if (k == cell) continue; cell = k;
    float r0 = h3(k), much = texture2D(noise, k.xz * .031 + .2).r;
    if (r0 > mix(.05, .62, smoothstep(.42, .8, much)) * (1. - kept * .55)) continue;
    vec3 c = (k + .25 + .5 * vec3(h3(k + 3.1), h3(k + 5.7), h3(k + 9.2))) * vec3(.105, .16, .105);
    float r = mix(.006, .026, pow(h3(k + 1.9), 3.));
    // Long ones, as the ice pushed them ahead while it froze.
    vec3 s = vec3(1., 1. + 2.4 * step(.6, h3(k + 4.4)), 1.);
    vec3 o = (a - c) / s, e = d / s; float A = dot(e, e), B = dot(o, e), C = dot(o, o) - r * r, D = B * B - A * C;
    if (D < 0.) continue;
    float t0 = (-B - sqrt(D)) / A; if (t0 < 0.) continue;
    if (inside(a + d * t0) > -.004) continue;
    vec3 n = normalize((o + e * t0) / s); float f = 1. - abs(dot(n, normalize(d)));
    vec3 l = around(reflect(d, n));
    vec3 col = mix(l * .75 + .25, l * .30, smoothstep(.35, .95, f)) + sunIs * pow(max(dot(n, normalize(coinSun + vec3(0., .3, 0.))), 0.), 40.) * 2.;
    float al = mix(.35, .95, smoothstep(.2, .9, f)) * (1. - sum.a);
    sum += vec4(col * al, al);
  }
  return sum;
}
/** Sheets where the ice has cracked and light catches on the air between. */
vec4 cracks(vec3 a, vec3 d, float len){
  vec4 sum = vec4(0.);
  for (int j = 0; j < 4; j++) {
    float fj = float(j);
    vec3 n = normalize(vec3(sin(fj * 2.3 + .7), .55 * sin(fj * 4.1 + .3) , cos(fj * 2.3 + .7)));
    vec3 c = vec3(cos(fj * 1.9 + 2.), 0., sin(fj * 2.7 + 1.)) * .42;
    float den = dot(d, n); 
    float before = 0., t = 0.;
    for (int i = 0; i <= 10; i++) {
      float s = float(i) / 10. * len; vec3 q = a + d * s - c;
      vec2 u = vec2(dot(q, normalize(cross(n, vec3(0.,1.,.01)))), q.y);
      float g = dot(q, n) + (texture2D(noise, u * .16 + fj * .23).r - .5) * .42 + (texture2D(noise, u * .7 + fj * .1).b - .5) * .05;
      if (i > 0 && g * before < 0.) {
        t = s - len / 10. * g / (g - before);
        q = a + d * t; u = vec2(dot(q - c, normalize(cross(n, vec3(0.,1.,.01)))), q.y);
        float r = length(vec2(u.x, u.y * 1.3)) + (texture2D(noise, u * .5 + fj * .31).b - .5) * .55;
        float m = smoothstep(.62, .30, r) * (1. - sum.a);
        if (m > .003 && inside(q) < -.006) {
          float rib = texture2D(noise, vec2(r * 1.15, atan(u.y, u.x) * .06 + fj)).a;
          float graze = pow(1. - min(abs(den), 1.), 2.);
          float glint = smoothstep(.55, .85, rib), torn = smoothstep(.35, .75, texture2D(noise, u * vec2(.9, .35) + fj * .7).a);
          vec3 col = mix(around(reflect(d, n)), vec3(1.12, 1.2, 1.24), .55) * (.62 + 1.1 * glint);
          float al = m * torn * (.02 + .30 * graze + .55 * glint * glint);
          sum += vec4(col * al, al);
        }
      }
      before = g;
    }
  }
  return sum;
}
void main(){
  vec3 o = (coinIn * vec4(eye, 1.)).xyz, d = normalize(p - o);
  vec3 a = (vec3(-L, -.37, -L) - o) / d, b = (vec3(L, .37, L) - o) / d, lo = min(a, b), hi = max(a, b);
  float t0 = max(max(lo.x, max(lo.y, lo.z)), 0.), t1 = min(hi.x, min(hi.y, hi.z));
  float dt = (t1 - t0) / 72., t = t0, was = t0; bool isHit = false;
  for (int i = 0; i < 72; i++) { t = t0 + dt * (float(i) + 1.); if (inside(o + d * t) < 0.) { isHit = true; break; } was = t; }
  if (!isHit) discard;
  for (int i = 0; i < 7; i++) { float m = (was + t) * .5; if (inside(o + d * m) < 0.) t = m; else was = m; }
  vec3 q = o + d * t; vec2 h = at_(q.xz); bool isTop = q.y - h.r > -h.g - q.y;
  vec3 n = normalAt(q.xz, isTop);
  // The film of water on it moves a little.
  vec2 film = vec2(texture2D(noise, q.xz * .55 + time * .013).r, texture2D(noise, q.xz * .55 - time * .011 + .4).g) - .5;
  n = normalize(n + vec3(film.x, 0., film.y) * .055 * (1. - kept));
  if (dot(n, d) > 0.) n = normalize(n - d * dot(n, d) * 1.02);
  float base = mix(.022, .055, kept), fr = base + (1. - base) * edgeOn(dot(n, -d));
  vec3 r = reflect(d, n);
  vec3 mirror = around(r);
  float eta = mix(1.31, 1.52, kept);
  vec3 e = refract(d, n, 1. / eta), col = vec3(0.), here = q - n * .004; float all = 0., thru = 1.; bool isOut = false;
  for (int k = 0; k < 3 && !isOut; k++) {
    float st = .045, s = 0., last = 0.; bool isEnd = false;
    for (int i = 0; i < 44; i++) { s += st; if (inside(here + e * s) > 0.) { isEnd = true; break; } last = s; }
    for (int i = 0; i < 6; i++) { float m = (last + s) * .5; if (inside(here + e * m) > 0.) s = m; else last = m; }
    if (k < 2) {
      vec4 bub = bubbles(here, e, s); col += thru * bub.rgb * exp(-all * 1.2); thru *= 1. - bub.a;
      vec4 cr = cracks(here, e, s); float some = 1. - kept * .7; col += thru * cr.rgb * some; thru *= 1. - cr.a * some;
    }
    // The light that lies in the thing that stays.
    if (light > .001) {
      float tm = -here.y / (abs(e.y) < 1e-3 ? 1e-3 : e.y);
      vec3 z = here + e * clamp(tm, 0., s);
      float near = length(z * vec3(1., 2.2, 1.));
      vec4 pic = texture2D(star, z.xz * vec2(1., -1.) / 1.45 + .5);
      col += thru * light * (vec3(1.5, .92, .30) * (exp(-near * 5.) * .55 + exp(-near * 1.6) * .16) + pic.rgb * pic.rgb * pic.a * 1.5 * step(0., tm) * step(tm, s));
    }
    all += s;
    vec3 x = here + e * s; vec2 g = at_(x.xz); bool top_ = x.y - g.r > -g.g - x.y;
    vec3 m = normalAt(x.xz, top_); if (dot(m, e) < 0.) m = normalize(m - e * dot(m, e) * 1.02);
    vec3 f1 = refract(e, -m, eta);
    if (dot(f1, f1) < .01 && k < 2) { e = reflect(e, m); here = x - m * .005; continue; }
    isOut = true;
    if (dot(f1, f1) < .01) f1 = reflect(e, m);
    vec3 f0 = refract(e, -m, eta - .014), f2 = refract(e, -m, eta + .018);
    if (dot(f0, f0) < .01) f0 = f1; if (dot(f2, f2) < .01) f2 = f1;
    vec3 far = vec3(beyond(x, f0).r, beyond(x, f1).g, beyond(x, f2).b);
    vec3 drink = mix(vec3(.95, .26, .13), mix(vec3(.20, .62, 1.95), vec3(2.3, .92, .16), smoothstep(.70, 1.08, length(x.xz * .6 + q.xz * .4))), kept) * all * .82;
    col += thru * far * exp(-drink);
  }
  // Somewhere in the middle it is milky, from air too fine to see.
  float milk = smoothstep(.45, .85, texture2D(noise, q.xz * .13 + .35).r) * (1. - exp(-all * 1.1)) * .10 * (1. - kept);
  col = mix(col, vec3(.86, .95, 1.) * 1.02, milk);
  col = mix(col, mirror, fr * mix(1., .8, kept));
  // A second, blurred gleam: the sun on the wet edge.
  col += sunIs * pow(max(dot(r, coinSun), 0.), 160.) * 1.6 * shine;
  if (glint > 0. && kept > .5) { float w = dot(q.xz, vec2(.8, -.6)) + q.y * .6 - (glint * 2.8 - 1.4); col += (sunIs * .42 + vec3(.10, .15, .24)) * (.55 * exp(-w * w * 70.) + .45 * exp(-w * w * 9.)) * smoothstep(0., .2, glint) * smoothstep(1., .8, glint) * (.4 + fr); }
  vec4 clip = view * (coinOut * vec4(q, 1.));
  gl_FragDepth = clip.z / clip.w * .5 + .5;
  gl_FragColor = vec4(mist(col, (coinOut * vec4(q, 1.)).xyz), 1.);
}`}));ii.frustumCulled=!1;ii.renderOrder=2;fh.add(ii);var NA=new H.PlaneGeometry(1.5*2,1.5*2,200,200),T_=(s,e)=>new H.Mesh(NA,new H.ShaderMaterial({uniforms:{...Tt,...pn,eta:{value:1.31},only:{value:new H.Vector3(1,1,1)}},defines:e,vertexShader:`${w_} uniform vec3 coinSun; uniform float coinLow, eta; varying vec2 old; varying float thick;
void main(){
  vec2 p = position.xy; vec2 h = round_(p); thick = h.r + h.g;
  vec3 a = vec3(p.x, max(h.r, 0.), p.y), d = -coinSun; float low = coinLow;
  vec2 from = a.xz + d.xz / d.y * (low - a.y);
  old = from;
#ifdef THROUGH
  vec3 e = refract(d, normalAt(p, true), 1. / eta); float s = (h.r + h.g) / max(-e.y, .2);
  vec3 b = a + e * s; vec2 g = round_(b.xz); b = a + e * max(.0, (a.y + max(g.g, -.05)) / max(-e.y, .2));
  vec3 m = normalAt(b.xz, false); vec3 f = refract(e, -m, eta); if (dot(f, f) < .01) thick = -1.;
  from = b.xz + f.xz / min(f.y, -.15) * (low - .05 - b.y);
#endif
  gl_Position = vec4(from / 2.6, 0., 1.);
}`,fragmentShader:s,side:H.DoubleSide,depthTest:!1,depthWrite:!1,transparent:!0,blending:H.CustomBlending,blendSrc:H.OneFactor,blendDst:H.OneFactor})),UA=T_("varying vec2 old; varying float thick; void main(){ gl_FragColor = vec4(0., 0., 0., smoothstep(-.01, .03, thick)); }",{}),FA=[[1.296,1,0,0],[1.31,0,1,0],[1.33,0,0,1]].map(([s,e,t,n])=>{let i=T_(`varying vec2 old; varying float thick; uniform vec3 only; uniform float kept;
void main(){ if (thick < .004) discard; vec2 x = dFdx(old), y = dFdy(old); float px = 5.2 / 512.;
  float much = min(abs(x.x * y.y - x.y * y.x) / (px * px), 9.);
  vec3 tint = mix(vec3(.93, .98, 1.), mix(vec3(1.42, .96, .40), vec3(.34, .66, 1.35), smoothstep(.72, 1.05, length(old))), kept) * exp(-thick * .25);
  gl_FragColor = vec4(only * tint * much * .97, 0.); }`,{THROUGH:1});return i.material.uniforms.eta.value=s,i.material.uniforms.only.value.set(e,t,n),i}),Jm=new H.Scene;Jm.add(UA,...FA);for(let s of Jm.children)s.frustumCulled=!1;var OA=new H.Camera;function A_(s){s.setRenderTarget(qm),s.clear(),s.render(Jm,OA)}var S_=new H.Vector3(0,1,0),BA=new H.Quaternion;function E_(s,e,t,n=1){let i=Wt.low;ii.quaternion.setFromUnitVectors(S_,e).multiply(BA.setFromAxisAngle(S_,t)),ii.scale.setScalar(n),ii.position.copy(e).multiplyScalar(i*n).add(s),ii.updateMatrixWorld(),pn.coinOut.value.copy(ii.matrixWorld),Tt.coinIn.value.copy(ii.matrixWorld).invert(),Tt.coinSun.value.copy(Tt.sun.value).transformDirection(Tt.coinIn.value),Tt.coinLow.value=-i}var zA=([s,e,t],n,i)=>{let[r,a]=[e*Math.cos(n)-t*Math.sin(n),e*Math.sin(n)+t*Math.cos(n)];return[s*Math.cos(i)-a*Math.sin(i),r,s*Math.sin(i)+a*Math.cos(i)]},Af=(s,e,t,n,i)=>{let r=[s],a=0;return e.forEach((o,l)=>{a+=n[l];let c=zA([0,0,-o],a,i),h=r[l];r.push([h[0]+c[0],h[1]+c[1],h[2]+c[2]])}),{joints:r,thick:t,side:i,bent:a}},kA=[Af([-1.36,-.46,-1.95],[1.92,1.12,.78],[.5,.41,.355,.285],[.2,.34,.2],-.14),Af([-.45,-.5,-2.2],[2.12,1.3,.84],[.5,.42,.365,.29],[.24,.4,.24],-.03),Af([.46,-.48,-2.05],[1.98,1.22,.82],[.48,.4,.35,.28],[.3,.46,.28],.08),Af([1.3,-.42,-1.65],[1.52,.86,.74],[.43,.345,.3,.245],[.34,.5,.3],.2)],VA={joints:[[-1.15,-.55,2],[-2.3,-.12,.62],[-3.02,.2,-.62],[-3.36,.5,-1.55]],thick:[.66,.5,.43,.31],side:.62,bent:.2},Km=[...kA,VA];var Ao=[-4.5,-6.7],Eo=[7.2,11.6],mi={curl:{value:0},water:{value:-9},wetAt:{value:new H.Vector4(0,0,0,0)},wetWide:{value:1.4},ring:{value:new H.Vector4(0,0,9,0)}},GA=Km.map(({joints:s},e)=>new H.Vector3(s[3][0]-s[0][0],0,s[3][2]-s[0][2]).normalize().cross(e===4?new H.Vector3(.75,.66,0).normalize():new H.Vector3(0,1,0)).normalize()),HA=Km.flatMap(s=>s.joints.slice(0,3).map(e=>new H.Vector3(...e))),WA={joints:{value:HA},axes:{value:GA},...mi},qA=`
uniform vec3 joints[15], axes[5]; uniform float curl;
vec3 about(vec3 v, vec3 a, float t){ return v * cos(t) + cross(a, v) * sin(t) + a * dot(a, v) * (1. - cos(t)); }
void bend(inout vec3 p, inout vec3 n, vec4 skin){
  int f = int(skin.x + .5); float s = skin.y * 3.;
  vec3 a = axes[f]; float most = (f == 4 ? .62 : 1. + float(f) * .10) * skin.z;
  for (int k = 2; k >= 0; k--) {
    float w = smoothstep(float(k) - (k == 0 ? -.10 : .22), float(k) + (k == 0 ? .62 : .22), s);
    float t = curl * most * w * (k == 0 ? .26 : k == 1 ? .42 : .30);
    vec3 j = joints[f * 3 + k];
    p = j + about(p - j, a, t); n = about(n, a, t);
  }
}`,Rf,Ef,jm;function As(s,e){if(!Rf)return-.5;let t=Math.min(Ef-1.001,Math.max(0,(s-Ao[0])/Eo[0]*Ef-.5)),n=Math.min(jm-1.001,Math.max(0,(e-Ao[1])/Eo[1]*jm-.5)),[i,r]=[Math.floor(t),Math.floor(n)],[a,o]=[t-i,n-r],l=(c,h)=>Rf[h*Ef+c]/4e3;return(l(i,r)*(1-a)+l(i+1,r)*a)*(1-o)+(l(i,r+1)*(1-a)+l(i+1,r+1)*a)*o}var R_=(s,e,t)=>(t=Math.min(1,Math.max(0,(t-s)/(e-s))),t*t*(3-2*t));function si(s,e){let n=-.86+.42*Math.exp(-(((s-.2)/4.2)**2)-((e+.6)/6.2)**2)+.1*Math.sin(s*.31+e*.17)+.09*Math.sin(e*.43-s*.12+1.3);n+=.62*R_(2.3,5.2,e),n+=.34*Math.exp(-(((s-2.9)/1)**2)-((e+.2)/2.2)**2);let i=Math.hypot(s,e+8);return i>44&&(n+=R_(44,100,i)*(5+4.5*Math.sin(s*.055+1)+3*Math.sin(s*.13+e*.05)+1.2*Math.sin(s*.31+e*.11))),n-.9*Math.exp(-(((e+19+1.6*Math.sin(s*.12))/3.4)**2))}var gi=(s,e)=>Math.max(si(s,e),As(s,e)),XA=`
float snowAt(vec2 p){
  float x = p.x, z = p.y;
  float near = exp(-pow((x - .2) / 4.2, 2.) - pow((z + .6) / 6.2, 2.));
  float y = -.86 + .42 * near + .1 * sin(x * .31 + z * .17) + .09 * sin(z * .43 - x * .12 + 1.3);
  y += .62 * smoothstep(2.3, 5.2, z);
  y += .34 * exp(-pow((x - 2.9) / 1., 2.) - pow((z + .2) / 2.2, 2.));
  float far = length(p + vec2(0., 8.));
  y += smoothstep(44., 100., far) * (5. + 4.5 * sin(x * .055 + 1.) + 3. * sin(x * .13 + z * .05) + 1.2 * sin(x * .31 + z * .11));
  return y - .9 * exp(-pow((z + 19. + 1.6 * sin(x * .12)) / 3.4, 2.));
}`;async function C_(){let s=await(await fetch("hand.bin")).arrayBuffer(),e=16,[t,n,i,r]=new Uint32Array(s,0,4),a=(M,v)=>{let S=new M(s,e,v);return e+=Math.ceil(S.byteLength/4)*4,S},o=new H.BufferGeometry;o.setAttribute("position",new H.BufferAttribute(Float32Array.from(a(Int16Array,t*3),M=>M/4e3),3)),o.setAttribute("facing",new H.BufferAttribute(a(Int8Array,t*4),4,!0)),o.setAttribute("skin",new H.BufferAttribute(Float32Array.from(a(Uint8Array,t*4),(M,v)=>v%4?M/255:M),4)),o.setIndex(new H.BufferAttribute(a(Uint16Array,n),1)),[Rf,Ef,jm]=[a(Int16Array,i*r),i,r];let l=new Float32Array(i*r);for(let M=0;M<r;M++)for(let v=0;v<i;v++){let[S,b]=[Ao[0]+(v+.5)/i*Eo[0],Ao[1]+(M+.5)/r*Eo[1]];l[M*i+v]=Rf[M*i+v]/4e3>si(S,b)?1:0}for(let M=0;M<3;M++)for(let v of[1,i]){let S=l.slice();for(let b=0;b<l.length;b++){let _=0;for(let w=-5;w<=5;w++)_+=S[Math.min(l.length-1,Math.max(0,b+w*v))];l[b]=_/11}}let c=new H.DataTexture(Uint8Array.from(l,M=>M*255),i,r,H.RedFormat);Object.assign(c,{magFilter:H.LinearFilter,minFilter:H.LinearFilter,needsUpdate:!0,unpackAlignment:1});let h=Tn(`attribute vec4 facing; attribute vec4 skin; varying vec3 p, n; varying vec4 more; ${qA}
void main(){ p = position; p.z += max(p.z - 3.4, 0.) * 5.; n = facing.xyz; bend(p, n, skin); more = vec4(max(facing.w, 0.), skin.x, skin.y, skin.z); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,`varying vec3 p, n; varying vec4 more; uniform float water, wetWide; uniform vec4 wetAt, ring;
void main(){
  vec3 m = normalize(n), v = normalize(eye - p);
  // The fine grain of skin, as a sculptor would leave it.
  vec3 w = pow(abs(m), vec3(4.)); w /= w.x + w.y + w.z;
  vec2 e = vec2(.008, 0.);
  #define GRAIN(q) (texture2D(noise, (q) * .9).b * .5 + texture2D(noise, (q) * 2.7).a * .28)
  vec2 q = p.xz;
  float g0 = GRAIN(q);
  vec2 slope = vec2(GRAIN(q + e.xy) - g0, GRAIN(q + e.yx) - g0) / e.x;
  m = normalize(m - vec3(slope.x, 0., slope.y) * .011 * w.y);
  float ao = clamp(more.x, .5, 1.); ao = mix(ao, ao * ao, .35);
  float s = min(sunAt(p, normalize(n)), smoothstep(-.02, .22, dot(normalize(n), sun)));
  vec3 light = throughIce(p);
  float c = dot(m, sun);
  // Light goes a little way into it and comes out warm, most where it turns away from the sun.
  vec3 wrap = vec3(.42, .22, .13);
  vec3 into = max((c + wrap) / (1. + wrap), 0.); into *= into;
  vec3 warm = mix(vec3(1.), vec3(1.10, .86, .72), smoothstep(.65, .0, abs(c)) * .8);
  vec3 skin_ = vec3(.90, .795, .715);
  skin_ *= .955 + .09 * texture2D(noise, p.xz * .13 + p.y * .1).r;
  // Blood shows at the tips, in the folds and in patches.
  float tip = smoothstep(.70, .98, more.z) * more.w;
  float patch_ = smoothstep(.45, .8, texture2D(noise, p.xz * .21 + p.y * .13 + .6).b);
  skin_ *= mix(vec3(1.), vec3(1.02, .80, .74), clamp(tip * .85 + patch_ * .28, 0., 1.));
  skin_ = mix(skin_, skin_ * vec3(.96, .58, .48), clamp(pow(1. - ao, 1.15) * .95, 0., 1.));
  vec3 bounce = mix(vec3(1.), vec3(1.14, .86, .76), (1. - ao));
  vec3 col = skin_ * (sunIs * into * mix(vec3(s), vec3(1.), vec3(.05,.02,.012)) * light * warm + skyOn(m) * ao * bounce);
  col *= mix(vec3(.90, .965, 1.09), vec3(1.), smoothstep(-.25, .30, c) * mix(.35, 1., s));
  col += skin_ * vec3(.085, .030, .022) * max(1. - s, smoothstep(.22, -.12, c)) * ao;
  // What shines on it.
  vec3 h = normalize(sun + v); float f = edgeOn(dot(m, v));
  col += sunIs * s * pow(max(dot(m, h), 0.), 34.) * .10 * light;
  col += mix(skyLow, skyHigh, .35) * (.02 + .30 * f) * ao * .5;

  // Water that has gathered: it darkens the skin, bends it, and mirrors the sky.
  float wave = (texture2D(noise, p.xz * .22 + time * .010).r + texture2D(noise, p.xz * .31 - time * .013).g - 1.) ;
  float rim = length((p.xz - wetAt.xy) * vec2(1., .92)) - wetWide * (1. + .34 * (texture2D(noise, p.xz * .08 + 3.).r - .5));
  float deep = -rim * .22; { float h_ = water + .06 - p.y, k_ = .10, m_ = max(k_ - abs(h_ - deep), 0.) / k_; deep = min(h_, deep) - m_ * m_ * k_ * .25; }
  if (deep > -.03 && n.y > .1) {
    float is = smoothstep(-.004, .006, deep);
    float edge = exp(-pow((deep - .012) / .014, 2.));
    vec2 t = vec2(texture2D(noise, p.xz * .22 + time * .010 + e.yx * .8).r - texture2D(noise, p.xz * .22 + time * .010).r, texture2D(noise, p.xz * .22 + time * .010 + e.xy * .8).r - texture2D(noise, p.xz * .22 + time * .010).r) * 5.;
    vec3 o = normalize(vec3(t.x * .25, 1., t.y * .25) + m * edge * .9);
    { vec2 rr = p.xz - ring.xy; float l = length(rr); o = normalize(o + vec3(rr.x, 0., rr.y) / max(l, .01) * sin((l - ring.z) * 42.) * exp(-pow((l - ring.z) * 9., 2.)) * ring.w * .5); }
    float fr = .02 + .98 * edgeOn(dot(o, v));
    float net = pow(1. - abs(texture2D(noise, p.xz * .30 + time * .012 + wave * .04).r + texture2D(noise, p.zx * .27 - time * .010).g - 1.), 14.);
    vec3 under = col * mix(vec3(.93, .95, .96), vec3(.58, .74, .78), clamp(deep * 8., 0., 1.)) * (.86 + net * 1.25 * s);
    vec3 on = under * (1. - fr) + skyAt(reflect(-v, o)) * fr + sunIs * pow(max(dot(o, h), 0.), 420.) * 12. * s;
    on *= 1. - .42 * exp(-pow((deep - .001) / .005, 2.));
    on += edge * .10 * s;
    col = mix(col, on, is);
  }
  gl_FragColor = vec4(mist(col, p), 1.);
}`,WA),d=new H.Mesh(o,h);d.frustumCulled=!1,tn.add(d);let[u,f]=[220,220],p=new Float32Array((u+1)*(f+1)*3),x=M=>Math.sign(M)*(Math.abs(M)*9+116*Math.abs(M)**4);for(let M=0;M<=f;M++)for(let v=0;v<=u;v++){let[S,b]=[x(v/u*2-1),x(M/f*2-1)-2];p.set([S,si(S,b),b],(M*(u+1)+v)*3)}let m=new H.BufferGeometry;m.setAttribute("position",new H.BufferAttribute(p,3));let g=[];for(let M=0;M<f;M++)for(let v=0;v<u;v++){let S=M*(u+1)+v;g.push(S,S+u+1,S+1,S+1,S+u+1,S+u+2)}m.setIndex(g);let y=new H.Mesh(m,Tn("varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",`${XA} uniform sampler2D shade; varying vec3 p;
void main(){
  vec2 q = p.xz; float far = length(p - eye);
  vec2 e = vec2(.03 + far * .002, 0.);
  #define BUMP(q) (snowAt(q) + (texture2D(noise, (q) * .021).r * .30 + texture2D(noise, (q) * .10).r * .07 + texture2D(noise, (q) * .55).b * .012 + texture2D(noise, (q) * 2.3).a * .0035) * mix(1., .55, land.y))
  float y = BUMP(q);
  vec3 m = normalize(vec3(y - BUMP(q + e.xy), e.x, y - BUMP(q + e.yx)));
  vec3 v = normalize(eye - p);
  float s = sunAt(p, vec3(0., 1., 0.));
  vec2 at = (q - vec2(${Ao[0].toFixed(1)}, ${Ao[1].toFixed(1)})) / vec2(${Eo[0].toFixed(1)}, ${Eo[1].toFixed(1)});
  float ao = at.x > 0. && at.y > 0. && at.x < 1. && at.y < 1. ? 1. - .62 * texture2D(shade, at).r : 1.;
  float c = max(dot(m, sun), 0.);
  // Snow
  vec3 white = vec3(.93, .95, .97);
  vec3 col = white * (sunIs * s * mix(c, .62, .30) * 1.04 + skyOn(m) * ao * vec3(.93, 1., 1.08));
  col += white * (1. - s) * vec3(.0, .012, .04);
  float spark = step(.9965, hash(floor(q * 95.))) * pow(max(hash(floor(q * 95.) + floor(v.xz * 34.)), 0.), 7.);
  col += spark * s * sunIs * 2.6 * exp(-far * .11);
  // Grass
  float blades = texture2D(noise, q * .62).a * .5 + texture2D(noise, q.yx * 2.1).b * .5, field = texture2D(noise, q * .023).r;
  vec3 young = mix(vec3(.36, .45, .20), vec3(.56, .60, .32), field), gold = mix(vec3(.66, .50, .24), vec3(.80, .69, .42), field);
  vec3 grass = mix(young, gold, land.z) * (.62 + .66 * blades);
  float dots = step(.988, hash(floor(q * 17.))) * step(.45, field) * exp(-far * .03);
  grass = mix(grass, vec3(1., .96, .90), dots * (1. - land.z));
  vec3 green = grass * (sunIs * s * (.30 + .8 * c) * 1.06 + skyOn(m) * ao * .95) + grass * sunIs * s * pow(max(dot(-v, sun), 0.), 3.) * .7;
  // Snow goes from the open ground first and stays longest in the hollows.
  float thaw = texture2D(noise, q * .045).r * .55 + texture2D(noise, q * .21).b * .30 + clamp((y + .9) * .35, 0., .15);
  float bare = smoothstep(land.x - .10, land.x + .06, thaw * .92 + .04) * land.y;
  col = mix(col, green, bare);
  // The river
  float bed = -.98 - y + .04 * (texture2D(noise, q * .05).r - .5);
  if (q.y < -10. && bed > -.05) {
    float is = smoothstep(-.01, .03, bed);
    float open = land.w;
    vec2 flow = vec2(time * .05, 0.);
    vec3 o = normalize(vec3((texture2D(noise, q * vec2(.07, .22) + flow).r - .5) * .34, 1., (texture2D(noise, q * vec2(.09, .30) + flow * .7).g - .5) * .50));
    o = normalize(mix(vec3(0., 1., 0.), o, open * .55 + .04));
    float fr = .04 + .96 * edgeOn(dot(o, v));
    vec3 h = normalize(sun + v);
    vec3 under = mix(vec3(.60, .76, .82), vec3(.10, .34, .38), open);
    vec3 river = under * (.55 + .5 * s) * (1. - fr) + skyAt(reflect(-v, o)) * fr * .92 + sunIs * s * pow(max(dot(o, h), 0.), mix(60., 420., open)) * mix(.4, 5., open);
    float cracks = smoothstep(.035, .0, abs(texture2D(noise, q * .035).g - .5)) * (1. - open);
    river = mix(river, vec3(1.02, 1.06, 1.08), cracks * .7);
    col = mix(col, river, is);
  }
  gl_FragColor = vec4(mist(col, p), 1.);
}`,{shade:{value:c}}));y.userData.noShadow=!0,y.frustumCulled=!1,y.renderOrder=50,tn.add(y)}var I_=[];function Kr(s,e,{x:t=0,around:n=10,tone:i=0}={}){let[r,a,o]=[[],[],[]];e.forEach(([l,c,h,d=0],u)=>{let[f,p]=[e[Math.max(0,u-1)],e[Math.min(e.length-1,u+1)]],x=(f[1]-p[1])/Math.max(1e-4,Math.abs(p[0]-f[0]))*Math.sign(p[0]-f[0]||1);for(let m=0;m<=n;m++){let g=m/n*Math.PI*2;r.push(t+Math.cos(g)*c,l,d+Math.sin(g)*h);let y=new H.Vector3(Math.cos(g)*h,x*Math.min(c,h),Math.sin(g)*c).normalize();if(a.push(y.x,y.y,y.z),u&&m){let M=u*(n+1)+m;o.push(M,M-n-1,M-1,M-1,M-n-1,M-n-2)}}}),I_.push({part:s,tone:i,place:r,facing:a,index:o})}var or=(s,e,t,n,i,{x:r=0,f:a=0,from:o=0,to:l=1,tone:c=0}={})=>Kr(s,Array.from({length:8},(h,d)=>{let u=(o+(l-o)*d/7)*Math.PI;return[e-Math.cos(u)*n,Math.max(.001,Math.sin(u)*t),Math.max(.001,Math.sin(u)*i),a]}),{x:r,tone:c});Kr(0,[[.33,.128,.106],[.345,.131,.109],[.42,.117,.096],[.52,.1,.08],[.6,.09,.07],[.68,.088,.066],[.74,.082,.06],[.78,.066,.052],[.81,.044,.042],[.835,.026,.028]],{around:14});Kr(1,[[.8,.026,.026],[.85,.025,.026]],{around:8});or(1,.905,.05,.066,.057,{f:.004});or(1,.898,.012,.012,.012,{f:.062});or(2,.918,.056,.066,.062,{f:-.009,from:.36});or(8,.885,.05,.085,.036,{f:-.038});or(9,.945,.06,.05,.062,{f:-.002,from:.4});or(10,.965,.03,.03,.03,{f:-.062});for(let[s,e]of[[3,-.045],[4,.045]])Kr(s,[[.5,.044,.05],[.38,.04,.046],[.25,.032,.034],[.12,.026,.028],[.045,.022,.024]],{x:e,around:8}),or(s,.026,.027,.028,.055,{x:e,f:.02,tone:1});for(let[s,e]of[[5,-.088],[6,.088]])Kr(s,[[.79,.008,.01],[.782,.022,.026],[.76,.031,.034],[.69,.029,.031],[.6,.026,.027],[.5,.027,.028],[.468,.027,.028]],{x:e,around:8}),or(s,.445,.018,.026,.018,{x:e,tone:2});Kr(7,[[.8,.05,.045],[.812,.064,.058],[.835,.062,.056],[.85,.046,.042]],{around:12});Kr(7,[[.83,.02,.012,.055],[.72,.022,.01,.083],[.6,.024,.009,.098],[.595,.001,.001,.098]],{x:.03,around:6,tone:1});var Jr=new H.InstancedBufferGeometry;{let[s,e,t,n]=[[],[],[],[]];for(let i of I_){let r=s.length/3;s.push(...i.place),e.push(...i.facing);for(let a=0;a<i.place.length/3;a++)t.push(i.part,i.tone);n.push(...i.index.map(a=>a+r))}Jr.setAttribute("position",new H.Float32BufferAttribute(s,3)),Jr.setAttribute("facing",new H.Float32BufferAttribute(e,3)),Jr.setAttribute("part",new H.Float32BufferAttribute(t,2)),Jr.setIndex(n)}var P_=170,YA={at:4,body:4,move:4,dress:4,more:4,gone:1},es={};for(let[s,e]of Object.entries(YA))es[s]=new H.InstancedBufferAttribute(new Float32Array(P_*e),e),es[s].setUsage(H.DynamicDrawUsage),Jr.setAttribute(`i_${s}`,es[s]);var Qm={colour:{value:0}},ZA=Tn(`attribute vec3 facing; attribute vec2 part; attribute vec4 i_at, i_body, i_move, i_dress, i_more; attribute float i_gone;
varying float gone; varying vec3 p, n; varying vec4 tint; varying float low; uniform float colour, time;
void rot(inout vec3 v, inout vec3 m, vec3 j, float a){ float c = cos(a), s = sin(a); v -= j; v = vec3(v.x, v.y * c - v.z * s, v.y * s + v.z * c) + j; m = vec3(m.x, m.y * c - m.z * s, m.y * s + m.z * c); }
void side(inout vec3 v, inout vec3 m, vec3 j, float a){ float c = cos(a), s = sin(a); v -= j; v = vec3(v.x * c - v.y * s, v.x * s + v.y * c, v.z) + j; m = vec3(m.x * c - m.y * s, m.x * s + m.y * c, m.z); }
vec3 dye(float h){ return h < .16 ? vec3(.34,.12,.07) : h < .32 ? vec3(.50,.31,.08) : h < .48 ? vec3(.07,.20,.21) : h < .64 ? vec3(.13,.21,.10) : h < .80 ? vec3(.11,.15,.30) : vec3(.36,.29,.21); }
void main(){
  vec3 v = position, m = facing; int k = int(part.x + .5);
  float child = i_body.y, stoop = i_body.z, sit = i_body.w, phase = i_move.x, stride = i_move.y, skirt = i_more.x;
  float swing = sin(phase) * stride;
  // A child has a larger head and shorter legs.
  if (k == 1 || k == 2 || k >= 8) { v = (v - vec3(0., .82, 0.)) * (1.22 + .50 * child) + vec3(0., .82, 0.); v.xz *= 1. - .0 * child; }
  if (k == 0 || k == 5 || k == 6 || k == 7) v.x *= 1. - .08 * child;
  if (k == 0) { float f = smoothstep(.56, .32, v.y); v.xz *= 1. + skirt * f * .34; v.y -= skirt * f * .17; v.z += swing * f * .05 + sin(phase * 2.) * stride * f * .02; m.y += skirt * f * .2; }
  if (k == 8) { v.y -= i_more.y > 1.5 ? 0. : .0; v.z -= stride * .04 * (1. + sin(phase * 2.)) * smoothstep(.95, .82, v.y); }
  if (k == 7 && part.y > .5) { float f = smoothstep(.82, .6, v.y); v.z -= f * (.05 + stride * .22) * step(.05, stride) * 1.6; v.x += f * sin(time * 3. + phase * 2.) * (.012 + stride * .03); v.y += f * stride * .12; }
  if (k == 3 || k == 4) {
    float s = k == 3 ? 1. : -1., x = k == 3 ? -.045 : .045;
    float knee = max(0., -sin(phase + (k == 3 ? 1.1 : 4.24))) * stride * 1.5 + sit * 1.45;
    rot(v, m, vec3(x, mix(.26, .0, step(.26, v.y)) , 0.), 0.);
    if (v.y < .26) rot(v, m, vec3(x, .26, 0.), knee);
    rot(v, m, vec3(x, .49, 0.), -swing * s * .95 - sit * 1.5);
  }
  if (k == 5 || k == 6) {
    float s = k == 5 ? -1. : 1., lift = k == 5 ? i_move.z : i_move.w;
    if (v.y < .62) rot(v, m, vec3(s * .088, .62, 0.), -(.18 + stride * .9 + min(lift, 1.) * .25 + sit * .7) );
    side(v, m, vec3(s * .088, .785, 0.), s * .13);
    rot(v, m, vec3(s * .088, .785, 0.), swing * s * -.9 - lift - sit * .25);
  }
  // Who sits has the coat in the lap.
  if (k == 0 && v.y < .5) { v.y = mix(v.y, .5 - (.5 - v.y) * .42, sit); v.z += sit * (.5 - position.y) * .62; v.xz *= 1. - sit * .10; }
  if (k != 3 && k != 4) rot(v, m, vec3(0., .5, 0.), (stoop + stride * .16) * (k == 0 ? smoothstep(.36, .60, position.y) : 1.));
  if (k == 1 || k == 2 || k >= 8) rot(v, m, vec3(0., .83, 0.), -stoop * .55 + i_more.z);
  v.y -= sit * .235; v.y += abs(cos(phase)) * stride * .045;
  float h = i_body.x; v *= h;
  // Nobody has hair twice: hat, long or short.
  if ((k == 8 && abs(i_more.y - 1.) > .5) || (k == 10 && i_more.y < 1.5) || (k == 9 && i_more.y > -.5) || (k == 7 && i_dress.w < .01)) v = vec3(0.);
  float c = cos(i_at.w), s = sin(i_at.w);
  p = vec3(v.x * c + v.z * s, v.y, -v.x * s + v.z * c) + i_at.xyz; n = vec3(m.x * c + m.z * s, m.y, -m.x * s + m.z * c);
  low = v.y / max(h, .01); gone = i_gone;
  vec3 ink = vec3(.018, .024, .030), coat = mix(ink * (1. + i_dress.x * 1.4), dye(i_dress.x) * .75, colour * i_more.w);
  vec3 skin = mix(vec3(.62, .38, .25), vec3(.16, .085, .05), i_dress.z);
  vec3 hair = mix(mix(vec3(.02, .015, .012), vec3(.13, .065, .025), fract(i_dress.x * 7.)), vec3(.74, .75, .76), i_dress.y);
  tint = vec4(k == 1 ? skin : k == 2 || k == 8 || k == 10 ? hair : k == 7 ? vec3(.70, .050, .030) : (k == 5 || k == 6) && part.y > 1.5 ? skin : k == 3 || k == 4 ? ink * 1.1 : k == 9 ? ink * 1.8 : coat, k == 7 ? 1. : 0.);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,`varying vec3 p, n; varying vec4 tint; varying float low, gone;
void main(){
  // Who goes gets light first, and then lets the light through.
  float grain = 0.; if (gone > 0.) { vec3 c_ = floor(p * 95.); grain = texture2D(noise, p.xy * 1.9 + p.z).b * .5 + hash(c_.xy + c_.z * 7.3) * .3 + (1. - low) * .45 - gone * 1.45 + .12; if (grain < 0.) discard; }
  vec3 m = normalize(n), v = normalize(eye - p); if (dot(m, v) < 0.) m = -m;
  float s = sunAt(p, m), c = max((dot(m, sun) + .12) / 1.12, 0.);
  float ao = mix(.55, 1., smoothstep(.0, .5, low));
  vec3 col = tint.rgb * (sunIs * c * s * 1.25 + skyOn(m) * ao * 1.05);
  // Wool takes the light at its edge.
  float rim = pow(1. - abs(dot(m, v)), 3.);
  col += rim * skyAt(vec3(m.x, .2, m.z)) * (.05 + tint.rgb * .7) * ao + rim * s * sunIs * .12 * max(dot(-v, sun) * .5 + .5, 0.);
  col = mix(col, vec3(1.35, 1.3, 1.2), max(smoothstep(0., .9, gone) * .55, step(.001, gone) * smoothstep(.16, .0, grain)));
  gl_FragColor = vec4(mist(col, p), 1.);
}`,Qm),L_=new H.Mesh(Jr,ZA);L_.frustumCulled=!1;tn.add(L_);var Cf=0,Gn={begin(){Cf=0},add(s,e,t,n,{height:i=.66,child:r=0,stoop:a=0,sit:o=0,phase:l=0,stride:c=0,left:h=0,right:d=0,tone:u=.3,grey:f=0,skin:p=.2,scarf:x=0,skirt:m=0,hair:g=0,nod:y=0,dyed:M=1,gone:v=0}={}){if(Cf>=P_||i<.01)return;let S=Cf++*4;es.at.array.set([s,e,t,n],S),es.body.array.set([i,r,a,o],S),es.move.array.set([l,c,h,d],S),es.dress.array.set([u,f,p,x],S),es.more.array.set([m,g,y,M],S),es.gone.array[S/4]=v},end(){Jr.instanceCount=Cf;for(let s of Object.values(es))s.needsUpdate=!0}};var e0=new H.BoxGeometry(1,1,1);function If(s,e){let t=new H.InstancedBufferGeometry;t.setIndex(e0.index),t.setAttribute("position",e0.attributes.position),t.setAttribute("facing",e0.attributes.normal);let[n,i,r,a]=[[],[],[],[]],o=new H.Quaternion;for(let c of s)n.push(...c.at,c.kind??0),i.push(...c.size,Math.random()),(c.turn??o).toArray(r,r.length),a.push(c.from??-1,c.to??99);t.setAttribute("i_at",new H.InstancedBufferAttribute(new Float32Array(n),4)),t.setAttribute("i_size",new H.InstancedBufferAttribute(new Float32Array(i),4)),t.setAttribute("i_turn",new H.InstancedBufferAttribute(new Float32Array(r),4)),t.setAttribute("i_when",new H.InstancedBufferAttribute(new Float32Array(a),2));let l=new H.Mesh(t,Tn(`attribute vec3 facing; attribute vec4 i_at, i_size, i_turn; attribute vec2 i_when; uniform float built, pace; varying vec3 p, n, own; varying vec4 what;
vec3 spin(vec3 v, vec4 q){ return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
void main(){
  float come = clamp((built - i_when.x) * pace, 0., 1.), go = clamp((built - i_when.y) * 9., 0., 1.);
  float e = 1. - pow(1. - come, 3.), is = step(.001, come) * (1. - go);
  own = position; what = vec4(i_size.xyz, i_at.w + i_size.w * .5);
  p = spin(position * i_size.xyz * mix(.4, 1., e) * is, i_turn) + i_at.xyz + vec3(0., (1. - e) * 1.6 - go * .6, 0.);
  n = spin(facing, i_turn); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,`varying vec3 p, n, own; varying vec4 what;
void main(){
  float kind = floor(what.w + .01), r = fract(what.w + .01) * 2.;
  vec3 m = normalize(n), q = (.5 - abs(own)) * what.xyz;
  // Worn edges.
  vec3 a = abs(own); float near = a.x > .499 ? min(q.y, q.z) : a.y > .499 ? min(q.x, q.z) : min(q.x, q.y);
  float edge = smoothstep(.045, .0, near);
  float far = length(p - eye);
  vec2 u = a.x > .499 ? p.zy : a.y > .499 ? p.xz : p.xy;
  float g = texture2D(noise, u * .33 + r).a * .55 + texture2D(noise, u * 1.3 + r * 3.).b * .45;
  vec3 col = mix(vec3(.62, .54, .43), vec3(.90, .82, .69), g * .7 + r * .3) * (1. - .36 * edge);
  if (kind > .5) col = mix(vec3(.17, .105, .06), vec3(.36, .25, .15), g * .6 + r * .4) * (1. - .3 * edge);
  if (kind > 1.5) col = mix(vec3(.93, .92, .88), vec3(.035, .045, .055), smoothstep(-.02, .02, sin(own.x * 31.4)));
  if (kind > 2.5) col = vec3(.03, .035, .04);
  m = normalize(m + (g - .5) * .35 * vec3(.5, 1., .5));
  vec3 snowy = vec3(.93, .95, .98);
  col = mix(col, snowy, smoothstep(.75, .95, n.y) * smoothstep(.30, .55, land.x + (g - .5) * .3) * step(kind, 2.5) * .92);
  float s = sunAt(p, normalize(n)), c = max(dot(m, sun), 0.);
  vec3 c_ = col * (sunIs * s * c * 1.15 + skyOn(m) * mix(.72, 1., smoothstep(-1., .8, p.y)));
  c_ += col * skyOn(vec3(0., -1., 0.)) * .22 * max(-m.y, 0.);
  gl_FragColor = vec4(mist(c_, p), 1.);
}`,{built:e,pace:xi.pace}));return l.frustumCulled=!1,tn.add(l),l}var xi={bridge:{value:1.4},pace:{value:14},market:{value:0}},ns=6,r0=new H.Vector3(-11.8,0,-10.4),$A=new H.Vector3(13.5,0,-30.5),is=$A.clone().sub(r0),Es=is.length()/ns;is.normalize();var JA=new H.Quaternion().setFromAxisAngle(new H.Vector3(0,1,0),Math.atan2(-is.z,is.x)),D_=new H.Vector3(-is.z,0,is.x),ts=-.35,Di=(Es-1.1)/2,jr=ts+Di+.62,a0=(s,e=0)=>r0.clone().addScaledVector(is,s*Es*ns).addScaledVector(D_,e).setY(jr+.1),o0=Math.atan2(is.x,is.z);function N_(){let s=[],e=(n,i,r,a,o,{roll:l=0,kind:c=0,to:h}={})=>{let d=r0.clone().addScaledVector(is,n).addScaledVector(D_,r),u=JA.clone().multiply(new H.Quaternion().setFromAxisAngle(new H.Vector3(0,0,1),l));s.push({at:[d.x,i,d.z],size:a,turn:u,from:o,to:h,kind:c})};for(let n=0;n<=ns;n++)for(let i=0;i<4;i++)e(n*Es,ts-1.25+i*.36,0,[1.18-i*.03,.35,1.66-i*.04],Math.max(0,n-.78+i*.05));for(let n=0;n<ns;n++){let i=(n+.5)*Es,r=Di+.22;for(let o=0;o<17;o++){let l=(o+.5)/17*Math.PI,c=Math.min(o,16-o)/(16/2),h=o===16/2;e(i-Math.cos(l)*r,ts+Math.sin(l)*r,0,[Math.PI*r/17*1.02,.44,1.4],n+.28+(h?.33:c*.28),{roll:Math.PI/2-l})}for(let o=0;o<7;o++){let l=(jr-.085-ts-.14)/7,c=ts+.14+(o+.5)*l,h=Es/2,d=Math.sqrt(Math.max(0,(Di+.4)**2-(c-ts)**2));for(let u of[-1,1]){let f=h-d;if(f<.16)continue;let p=Math.max(1,Math.round(f/.62));for(let x=0;x<p;x++)e(i+u*(d+(x+.5)*f/p),c,0,[f/p-.02,l-.015,1.28],n+.64+o*.03+x*.01)}}for(let o=0;o<8;o++){let l=n*Es+(o+.5)/8*Es;e(l,jr-.03,0,[Es/8-.02,.23,1.6],n+.86+o*.008);for(let c of[-.72,.72])e(l,jr+.22,c,[Es/8-.03,.27,.15],n+.92+o*.008)}let a={kind:1,to:n+.72};for(let o of[-.62,.62]){for(let l=1;l<8;l++){let c=-Di+l/8*Di*2,h=Math.sqrt(Math.max(.05,(Di-.08)**2-c*c));e(i+c,ts-1.1+(h+1.1)/2,o,[.075,h+1.1,.075],n+.05+l*.02,a)}for(let l of[.35,1.05])e(i,ts+l,o*1.06,[Math.sqrt(Math.max(0,Di**2-l*l))*2,.09,.05],n+.2,a);for(let l=0;l<10;l++){let c=(l+.5)/10*Math.PI;e(i-Math.cos(c)*(Di-.05),ts+Math.sin(c)*(Di-.05),o,[Math.PI*Di/10*1.02,.09,.09],n+.22,{...a,roll:Math.PI/2-c})}for(let l of[-1,1])e(i+l*Di*.45,ts+.15,o*1.1,[2.2,.06,.05],n+.24,{...a,roll:l*.75})}}return If(s,xi.bridge)}var Pf=[[-6.4,-8.6,.5],[-3,-10.4,.15],[1.2,-10.9,-.1],[6.4,-9.4,-.5],[8.6,-6.3,-.9]],lr=[2.62,-3.35,-.42];function U_(){let s=[],e=(n,i,r)=>{let a=new H.Quaternion().setFromAxisAngle(new H.Vector3(0,1,0),r),o=si(n,i);return(l,c,h,d,u,f={})=>{let p=new H.Vector3(l,c,h).applyQuaternion(a),x=f.tilt?a.clone().multiply(new H.Quaternion().setFromAxisAngle(new H.Vector3(1,0,0),f.tilt)):a;s.push({at:[n+p.x,o+p.y,i+p.z],size:d,turn:x,kind:u,from:f.from??0,to:f.to??1})}};Pf.forEach(([n,i,r],a)=>{let o=e(n,i,r),l=a*.02;for(let c of[-.72,.72])for(let h of[-.36,.36])o(c,.5,h,[.05,h<0?1.12:.92,.05],1,{from:l});o(0,.36,.1,[1.5,.07,.6],1,{from:l}),o(0,.18,.36,[1.44,.3,.04],1,{from:l}),o(0,1.02,.12,[1.68,.035,1.05],2,{tilt:.24,from:l});for(let c=0;c<6;c++)o(-.58+c*.23,.45+c%2*.02,.1+c*7%3*.08,[.16,.12+c%3*.05,.16],(c+a)%3?1:0,{from:l})});let t=e(...lr);for(let n of[-.42,.42])t(n,.09,0,[.06,.2,.22],1,{from:1.1,to:9});t(0,.2,0,[1.1,.045,.27],1,{from:1.12,to:9}),t(0,.36,-.13,[1.1,.12,.035],1,{from:1.14,to:9});for(let n of[-.42,.42])t(n,.28,-.135,[.045,.24,.04],1,{from:1.12,to:9});return If(s,xi.market)}var F_=700,O_=new H.PlaneGeometry(1,1),Ro=new H.InstancedBufferGeometry;Ro.setIndex(O_.index);Ro.setAttribute("position",O_.attributes.position);var[t0,n0]=[0,1].map(()=>new H.InstancedBufferAttribute(new Float32Array(F_*4),4).setUsage(H.DynamicDrawUsage));Ro.setAttribute("i_at",t0);Ro.setAttribute("i_is",n0);var l0=new H.Mesh(Ro,new H.ShaderMaterial({uniforms:{...Tt},side:H.DoubleSide,alphaToCoverage:!0,vertexShader:`attribute vec4 i_at, i_is; varying vec2 u; varying vec3 p, n; varying float kind;
vec3 about(vec3 v, vec3 a, float t){ return v * cos(t) + cross(a, v) * sin(t) + a * dot(a, v) * (1. - cos(t)); }
void main(){ u = position.xy * 2.; kind = i_is.x; vec3 v = position * i_at.w; n = vec3(0., 0., 1.);
  if (kind < .5 || kind > 3.5) { vec3 a = normalize(vec3(sin(i_is.z * 5.), 1., cos(i_is.z * 7.))); v = about(v, a, i_is.y); n = about(n, a, i_is.y); p = i_at.xyz + v; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }
  else { p = i_at.xyz; vec4 q = viewMatrix * vec4(p, 1.); q.xy += v.xy * vec2(1., kind > 1.5 && kind < 2.5 ? 1.7 : 1.); gl_Position = projectionMatrix * q; } }`,fragmentShader:`${ws} varying vec2 u; varying vec3 p, n; varying float kind;
void main(){
  float r = length(u), a; vec3 c, v = normalize(p - eye); float thru = pow(max(dot(v, sun) * .5 + .5, 0.), 2.), s = 1.;
  if (kind < .5) { a = smoothstep(1., .9, length(u * vec2(1.35, 1.)) + .25 * smoothstep(.5, 1., u.y) * (1. - abs(u.x) * 3.)); c = mix(vec3(1., .80, .80), vec3(1., .94, .92), r) * (sunIs * (abs(dot(n, sun)) * .5 + .25 + thru * .55) + skyOn(vec3(0., 1., 0.)) * .8); }
  else if (kind < 1.5) { a = smoothstep(1., .2, r) * .95; c = vec3(1.25, 1.3, 1.36); }
  else if (kind < 2.5) { a = smoothstep(1., .6, r); c = mix(vec3(.45, .66, .78), vec3(1.8, 1.9, 2.), smoothstep(.55, .0, length(u - vec2(-.2, .35)))) ; }
  else if (kind < 3.5) { a = smoothstep(1., .85, max(abs(u.x) + abs(u.y) * .6, abs(u.y))); c = mix(vec3(.30, .62, .76), vec3(1.5, 1.65, 1.75), step(.1, u.x + u.y * .4)); }
  else { a = smoothstep(1., .9, length(u * vec2(1.9, 1.))); c = vec3(.86, .52, .08) * (sunIs * (abs(dot(n, sun)) * .5 + .3 + thru * .6) + skyOn(vec3(0., 1., 0.)) * .8); }
  if (a < .05) discard; gl_FragColor = vec4(mist(c, p), a);
}`}));l0.frustumCulled=!1;l0.userData.noShadow=!0;tn.add(l0);var ph=0,Qr={begin:()=>ph=0,add(s,e,t,n,i,r=0,a=0){ph>=F_||(t0.array.set([e,t,n,i],ph*4),n0.array.set([s,r,a,0],ph++*4))},end(){Ro.instanceCount=ph,t0.needsUpdate=n0.needsUpdate=!0}},B_=150,KA=new H.IcosahedronGeometry(1,3),gh=new H.InstancedBufferGeometry;gh.setAttribute("position",KA.attributes.position);var[i0,s0]=[0,1].map(()=>new H.InstancedBufferAttribute(new Float32Array(B_*4),4).setUsage(H.DynamicDrawUsage));gh.setAttribute("i_at",i0);gh.setAttribute("i_is",s0);var z_=new H.Mesh(gh,new H.ShaderMaterial({uniforms:{...Tt,...fi},vertexShader:`attribute vec4 i_at, i_is; varying vec3 p, n; varying float flat_, mid;
void main(){ vec3 v = position; mid = length(position.xz); vec3 s = i_is.xyz * i_at.w; flat_ = i_is.w; n = normalize(v / i_is.xyz);
  if (i_is.w > .5) { float r = length(v.xz); v.xz *= mix(1., 1. / max(max(r, abs(v.y)), .3), .8); v.y = clamp(v.y * 2.5, -1., 1.); n = normalize(vec3(position.x, position.y * 4., position.z)); }
  p = i_at.xyz + v * s; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`${ws} varying vec3 p, n; varying float flat_, mid; uniform sampler2D behind; uniform mat4 view; uniform vec2 size;
void main(){
  vec3 m = normalize(n), v = normalize(p - eye); float c = max(dot(m, -v), 0.), f = .03 + .97 * edgeOn(c);
  vec4 a = view * vec4(p - m * .001, 1.); vec2 u = a.xy / a.w * .5 + .5; float far = length(p - eye);
  vec3 side = m - v * dot(m, v); vec4 b = view * vec4(p - side * .20 / (1. + flat_ * 2.), 1.); vec2 w = b.xy / b.w * .5 + .5;
  vec3 col = texture2D(behind, w).rgb * mix(vec3(.93, .97, .98), vec3(.50, .80, .92), flat_);
  // A coin has a rim, and a milky heart.
  if (flat_ > .5) { float rim = smoothstep(.10, .0, abs(mid - .80)); col = mix(col, vec3(.50, .80, .92), .34 + .16 * texture2D(noise, p.xz * .5).b); col += vec3(.55, .68, .72) * rim * .55; col *= 1. - .30 * smoothstep(.08, .0, abs(mid - .68)); }
  col *= mix(1., .30, smoothstep(.55, .08, c));
  // The far side glows.
  float g = max(dot(normalize(side + vec3(0., -.35, 0.)), -normalize(sun - v * dot(sun, v))), 0.);
  col += sunIs * smoothstep(.55, 1., g) * smoothstep(.95, .5, c) * .85;
  col = mix(col, skyAt(reflect(v, m)), f);
  col += sunIs * pow(max(dot(reflect(v, m), sun), 0.), 260.) * 9.;
  gl_FragColor = vec4(mist(col, p), 1.);
}`}));z_.frustumCulled=!1;fh.add(z_);var mh=0,ss={begin:()=>mh=0,add(s,e,t,n,[i,r,a]=[1,.7,1],o=0){mh>=B_||n<.002||(i0.array.set([s,e,t,n],mh*4),s0.array.set([i,r,a,o],mh++*4))},end(){gh.instanceCount=mh,i0.needsUpdate=s0.needsUpdate=!0}};var c0=s=>()=>(s=s*16807%2147483647)/2147483647;function jA({seed:s,lights:e,step:t,reach:n,take:i,high:r}){let a=c0(s),o=[];for(;o.length<e;){let[u,f,p]=[a()*2-1,a()*2-1,a()*2-1],x=Math.hypot(u,f,p);x>1||x<.25||o.push([u*.56,r+f*.36-.1*(u*u+p*p),p*.56])}let l=[{p:[0,0,0],up:-1,far:0,kids:0}];for(;l.at(-1).p[1]<r-.36;){let u=l.at(-1),f=u.p[1]*9;l.push({p:[Math.sin(f)*.022,u.p[1]+t,Math.sin(f*1.3+1)*.018],up:l.length-1,far:u.far+t,kids:0})}let c=o.map(()=>[n,-1]),h=0;for(let u=0;u<90&&o.length;u++){let f=new Map,p=l.length;for(let x=o.length-1;x>=0;x--){let[m,g]=c[x];for(let M=h;M<p;M++){let{p:v}=l[M],S=Math.hypot(v[0]-o[x][0],v[1]-o[x][1],v[2]-o[x][2]);S<m&&([m,g]=[S,M])}if(c[x]=[m,g],g<0)continue;if(m<i){o.splice(x,1),c.splice(x,1);continue}let y=f.get(g)??[0,0,0];for(let M=0;M<3;M++)y[M]+=(o[x][M]-l[g].p[M])/m;f.set(g,y)}if(h=p,!f.size)break;for(let[x,m]of f){let g=l[x];if(g.kids>3)continue;let y=Math.hypot(...m)||1,M=m.map(S=>S/y+(a()-.5)*.45);M[1]-=.06;let v=Math.hypot(...M);l.push({p:g.p.map((S,b)=>S+M[b]/v*t),up:x,far:g.far+t,kids:0}),g.kids++}}for(let u of l)u.load=0;for(let u=l.length-1;u>0;u--)l[u].load+=1,l[l[u].up].load+=l[u].load;let d=Math.max(...l.map(u=>u.far));for(let u of l)u.r=.002+.00105*u.load**.44+.016*Math.exp(-u.p[1]*24),u.when=u.far/d,u.isTip=u.kids===0;return l}function QA(s,{sides:e,leaves:t,size:n,seed:i}){let r=c0(i),a={axis:[],from:[],out:[],info:[],index:[]};s.forEach((u,f)=>{if(u.up<0)return;let p=s[u.up],x=new H.Vector3(...u.p).sub(new H.Vector3(...p.p)).normalize(),m=new H.Vector3(1,.02,.1).cross(x).normalize(),g=x.clone().cross(m),y=a.axis.length/3;for(let[M,v]of[[p,Math.min(p.r,u.r*1.5)],[u,u.r]])for(let S=0;S<=e;S++){let b=S/e*Math.PI*2,_=m.clone().multiplyScalar(Math.cos(b)).addScaledVector(g,Math.sin(b)),w=(M===p?-.6:.35)*v;a.axis.push(M.p[0]+x.x*w,M.p[1]+x.y*w,M.p[2]+x.z*w),a.from.push(...p.p),a.out.push(_.x,_.y,_.z),a.info.push(v,p.when,u.when,S/e)}for(let M=0;M<e;M++)a.index.push(y+M,y+M+1,y+e+1+M,y+M+1,y+e+2+M,y+e+1+M)});let o=new H.BufferGeometry;for(let u of["axis","from","out"])o.setAttribute(u,new H.Float32BufferAttribute(a[u],3));o.setAttribute("info",new H.Float32BufferAttribute(a.info,4)),o.setIndex(a.index);let l=s.filter(u=>u.load<9&&u.up>=0),c={axis:[],out:[],info:[],corner:[],index:[]},h=s.reduce((u,f)=>u+f.p[1],0)/s.length;for(let u=0;u<t;u++){let f=l[Math.floor(r()*l.length)],p=n*.9,x=f.p.map(w=>w+(r()-.5)*p),m=new H.Vector3(x[0],(x[1]-h)*1.25+.05,x[2]).normalize(),g=new H.Vector3(m.x+(r()-.5)*1.5,m.y+(r()-.5)*1.5,m.z+(r()-.5)*1.5).normalize(),y=new H.Vector3(r()-.5,r()-.5,r()-.5).cross(g).normalize(),M=g.clone().cross(y),v=n*(.6+r()*.75),[S,b]=[r(),Math.floor(r()*4)],_=c.axis.length/3;for(let[w,I]of[[-1,-1],[1,-1],[1,1],[-1,1]])c.axis.push(...x),c.out.push(m.x,m.y,m.z),c.corner.push((y.x*w+M.x*I)*v,(y.y*w+M.y*I)*v,(y.z*w+M.z*I)*v),c.info.push(f.when,S,(w+1)/2/4+b/4,(I+1)/2);c.index.push(_,_+1,_+2,_,_+2,_+3)}let d=new H.BufferGeometry;for(let u of["axis","out","corner"])d.setAttribute(u,new H.Float32BufferAttribute(c[u],3));return d.setAttribute("info",new H.Float32BufferAttribute(c.info,4)),d.setIndex(c.index),{wood:o,crown:d}}var e2=(()=>{let e=Object.assign(document.createElement("canvas"),{width:512,height:256}),t=e.getContext("2d"),n=c0(3);for(let r=0;r<4;r++){for(let a=0;a<9;a++){let o=a*2.4+r,l=Math.sqrt(a/9)*128*.34,c=128*(.1+n()*.035);t.save(),t.translate(128*(r+.5)+Math.cos(o)*l,128*.5+Math.sin(o)*l),t.rotate(n()*6),t.scale(1,.72+n()*.28);for(let h=0;h<5;h++){t.rotate(Math.PI*2/5);let d=t.createRadialGradient(0,0,0,0,-c*.6,c);d.addColorStop(0,"rgb(255,70,60)"),d.addColorStop(.45,"rgb(255,205,90)"),d.addColorStop(1,"rgb(255,255,120)"),t.fillStyle=d,t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-c*.75,-c*.45,-c*.45,-c*1.15,0,-c*.95),t.bezierCurveTo(c*.45,-c*1.15,c*.75,-c*.45,0,0),t.fill()}t.restore()}for(let a=0;a<12;a++){let o=a*2.4+r,l=Math.sqrt(a/12)*128*.33,c=128*(.15+n()*.05);t.save(),t.translate(128*(r+.5)+Math.cos(o)*l,128*1.5+Math.sin(o)*l),t.rotate(o+1.57+(n()-.5));let h=150+n()*105,d=t.createLinearGradient(-c*.4,0,c*.4,0);d.addColorStop(0,`rgb(255,${h},0)`),d.addColorStop(.49,`rgb(255,${h*.84},0)`),d.addColorStop(.5,`rgb(255,${h*.62},0)`),d.addColorStop(1,`rgb(255,${h*.9},0)`),t.fillStyle=d,t.beginPath(),t.moveTo(0,c*.9),t.quadraticCurveTo(-c*.62,0,0,-c*.95),t.quadraticCurveTo(c*.62,0,0,c*.9),t.fill(),t.restore()}}let i=new H.CanvasTexture(e);return i.flipY=!1,i.anisotropy=4,i})(),xh={sprays:{value:e2},crown:{value:new H.Vector4(0,0,0,1)},wind:{value:0}},k_=`
attribute vec4 i_tree, i_more; attribute vec3 axis, out_; attribute vec4 info; uniform float time, wind; uniform vec4 crown;
varying vec3 p, n; varying vec4 k_;
float size_(){ return i_tree.w * mix(.10, 1., pow(i_more.x, .85)); }
vec3 stand(vec3 q){ float c = cos(i_more.y), s = sin(i_more.y); float h = size_(); vec3 w = vec3(q.x * c + q.z * s, q.y, -q.x * s + q.z * c) * h;
  float b = q.y * q.y * wind; w += h * b * vec3(sin(time * 1.1 + i_tree.x) * .016, 0., cos(time * .9 + i_tree.z) * .012); return w + i_tree.xyz; }`;function h0({high:s,trees:e,...t}){let{wood:n,crown:i}=QA(jA({high:s,...t}),t),r=new H.InstancedBufferAttribute(new Float32Array(e*4),4),a=new H.InstancedBufferAttribute(new Float32Array(e*4),4),o=(d,u)=>{let f=new H.InstancedBufferGeometry;f.setIndex(d.index);for(let[x,m]of Object.entries(d.attributes))f.setAttribute(x==="out"?"out_":x,m);f.setAttribute("position",d.attributes.axis),f.setAttribute("i_tree",r),f.setAttribute("i_more",a),f.instanceCount=e;let p=new H.Mesh(f,u);return p.frustumCulled=!1,tn.add(p),p},l=o(n,Tn(`${k_} attribute vec3 from;
void main(){
  float g = i_more.x > 0. ? .40 + i_more.x * .66 : 0., t = clamp((g - info.y) / max(info.z - info.y, .001), 0., 1.);
  vec3 q = mix(from, axis, t); float r = info.x * clamp((g - info.y) * 2.6 + .16, 0., 1.) * step(info.y, g) * mix(1.25, 1., i_more.x);
  vec3 w = stand(q + out_ * r); float c = cos(i_more.y), s = sin(i_more.y);
  n = vec3(out_.x * c + out_.z * s, out_.y, -out_.x * s + out_.z * c); p = w; k_ = vec4(info.w, q.y, 0., 0.);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.);
}`,`varying vec3 p, n; varying vec4 k_; uniform vec4 crown;
void main(){
  vec3 m = normalize(n), v = normalize(eye - p);
  float rough = texture2D(noise, vec2(k_.x * 1.5, k_.y * 1.6)).a * .6 + texture2D(noise, vec2(k_.x * 4., k_.y * 4.)).b * .4;
  float s = sunAt(p, m), c = max((dot(m, sun) + .15) / 1.15, 0.);
  vec3 bark = mix(vec3(.050, .040, .036), vec3(.22, .175, .145), rough);
  bark = mix(bark, vec3(.93, .95, .98), smoothstep(.45, .8, m.y + (rough - .5) * .5) * crown.w);
  vec3 col = bark * (sunIs * c * s * 1.15 + skyOn(m) * mix(.5, .9, smoothstep(0., .4, k_.y)));
  col += pow(1. - abs(dot(m, v)), 3.) * s * sunIs * .12;
  gl_FragColor = vec4(mist(col, p), 1.);
}`,xh,{side:H.DoubleSide})),c="varying vec4 k_; varying vec2 much; uniform sampler2D sprays; float cover(){ float a = texture2D(sprays, vec2(k_.z, k_.w)).a; return a; }",h=o(i,Tn(`${k_} attribute vec3 corner; varying vec2 much;
void main(){
  float r = info.y, g = i_more.x > 0. ? .40 + i_more.x * .66 : 0.;
  float bloom = smoothstep(r * .7, r * .7 + .3, crown.x), leaf = smoothstep(r * .75, r * .75 + .25, crown.y);
  float is = max(bloom, leaf) * smoothstep(info.x, info.x + .10, g);
  float flower = step(leaf, bloom + .001);
  vec3 q = stand(axis); float c = cos(i_more.y), s = sin(i_more.y);
  vec3 o = corner * mix(.95, 1.12, flower) * is * (1. + .14 * sin(time * 2.3 + r * 40.) * wind);
  vec3 w = q + vec3(o.x * c + o.z * s, o.y, -o.x * s + o.z * c) * size_() * mix(1.9, 1., i_more.x);
  p = w; n = vec3(out_.x * c + out_.z * s, out_.y, -out_.x * s + out_.z * c);
  k_ = vec4(r, is, info.z, info.w * .5 + (flower > .5 ? 0. : .5)); much = vec2(flower, length(axis.xz));
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.);
}`,`${c} varying vec3 p, n; uniform vec4 crown;
void main(){
  vec4 t = texture2D(sprays, vec2(k_.z, k_.w)); float a = clamp((t.a - .5) / max(fwidth(t.a), .001) + .5, 0., 1.); if (a < .1) discard;
  vec3 m = normalize(n), v = normalize(eye - p);
  float s = sunAt(p, m * .5), c = dot(m, sun);
  float in_ = smoothstep(.05, .46, much.y);
  vec3 pink = mix(vec3(.96, .56, .62), vec3(1., .92, .90), t.g * .55 + k_.x * .45); pink = mix(vec3(.86, .40, .44), pink, smoothstep(.15, .7, t.g)); pink = mix(vec3(.80, .38, .44), pink, .35 + .65 * in_);
  vec3 green = mix(vec3(.10, .23, .045), vec3(.26, .42, .09), k_.x) * (.5 + t.g * .8);
  vec3 gold = mix(vec3(.72, .30, .05), vec3(.90, .60, .10), k_.x) * (.5 + t.g * .75);
  vec3 leaf = mix(mix(green, gold, smoothstep(k_.x * .7, k_.x * .7 + .3, crown.z)), pink, much.x);
  // Light comes through petals and leaves from behind.
  float thru = pow(max(dot(-v, sun) * .5 + .5, 0.), 2.);
  vec3 col = leaf * (sunIs * s * (max(c, 0.) * .95 + .16 + thru * .55) + skyOn(m) * mix(.50, 1., in_) * mix(.95, 1.05, much.x));
  col += leaf * leaf * (1. - s) * sunIs * .16;
  gl_FragColor = vec4(mist(col, p), a);
}`,xh,{side:H.DoubleSide,alphaToCoverage:!0,cut:`${c} void main(){ if (cover() < .5 || k_.y < .02) discard; gl_FragColor = vec4(1.); }`}));return{trunk:l,leaves:h,set(d,u,f,p,x,m,g=d*2.4){r.array.set([u,f,p,m>.001?x:0],d*4),a.array.set([m,g,0,0],d*4),r.needsUpdate=a.needsUpdate=!0}}}var d0=s=>()=>(s=s*16807%2147483647)/2147483647,Zn=(s,e,t,n,i)=>He((i-s)/(e-s))*(1-He((i-t)/(n-t))),le={ice:0,kept:0,isKept:!1,runners:0,pair:1,visit:0,ida:1,family:0,time:0,flow:1},t2=s=>s<21.4?s/21.4*4:4+(s-21.4)/13.6*3.24,Rs=[3.75,-5],H_,W_,Nf=[];{let s=d0(5),e=[];for(;e.length<64;){let[t,n]=[s()*44-22,-7.5-s()*44];if(Math.abs(n+19+1.6*Math.sin(t*.12))<4.6+Math.abs(t)*.02||Math.hypot(t-Rs[0],n-Rs[1])<5.4||Math.abs(t)<3.4&&n>-9.5)continue;let[i,r]=[25.3,-20.1],a=((t+11.8)*i+(n+10.4)*r)/(i*i+r*r);a>-.12&&a<1.12&&Math.hypot(t+11.8-i*a,n+10.4-r*a)<2.6||e.some(o=>Math.hypot(o[0]-t,o[1]-n)<2.5)||e.push([t,n])}e.sort((t,n)=>n[1]-t[1]),e.forEach(([t,n],i)=>Nf.push({x:t,z:n,from:2.5+i/64*17+s()*4,high:3+s()*1.5}))}var f0=46,p0=[];function n2(){let s=d0(21),e=()=>{if(s()<.55){let[t,n,i]=Pf[Math.floor(s()*Pf.length)];return[t+Math.sin(i)*.95+(s()-.5)*1.3,n+Math.cos(i)*.95+s()*.35]}return[s()*19-9.5,-7.2-s()*6]};for(let t=0;t<f0;t++){let[n,i]=[s()*22-11,-7.4-s()*7],r=s(),a=t%3===0?Nf[t]:{x:s()*16-9,z:-7.4-s()*4.6};p0.push({x:n,z:i,yaw:s()*6,to:e(),spot:e,phase:s()*6,wait:s()*2,quick:.8+s()*.5,coin:s()<.6?1:0,look:{tone:r,height:.68+s()*.1,skin:s()*.9,skirt:s()<.45?.6:0,hair:s()<.5?-1:s()<.6?1:0,grey:s()<.12?.8:0},rest:[a.x+(s()-.5)*1.3,a.z+.75+s()*.5],sits:s()<.3?1:0,stride:0,sit:0,far:s()*6.28,next:s})}}var Df=[],u0=[];function i2(){let s=d0(9);for(let e=0;e<340;e++)Df.push([s()*13-5,s(),s()*14-10,s()*6,.7+s()*.6]);for(let e=0;e<300;e++)u0.push([s()*22-11,s()*8,s()*24-17,s()*6,.6+s()*.8])}function q_(){H_=h0({seed:1234,lights:1150,step:.024,reach:.3,take:.04,high:.66,trees:1,sides:7,leaves:9500,size:.023}),W_=h0({seed:77,lights:120,step:.05,reach:.4,take:.09,high:.64,trees:Nf.length,sides:4,leaves:560,size:.058}),N_(),U_(),n2(),i2()}var ea=[[2.75,-2.6],[2.65,-1.3],[2.15,-.35],[1.42,-.22]];function Lf(s){let e=Mt(s)*(ea.length-1),t=Math.min(ea.length-2,Math.floor(e)),n=e-t,[i,r,a,o]=[ea[Math.max(0,t-1)],ea[t],ea[t+1],ea[Math.min(ea.length-1,t+2)]];return[0,1].map(l=>.5*(2*r[l]+(a[l]-i[l])*n+(2*i[l]-5*r[l]+4*a[l]-o[l])*n*n+(3*r[l]-i[l]-3*a[l]+o[l])*n**3))}var V_=s=>s<17?Be(.23,.655,Mt(s/17)**.72):.655,G_=s=>Mt((15-s)/11);function s2(){let s=le.isKept?le.kept:le.ice;if(le.pair<.01)return;let e=le.time,t=7+s,n=V_(t),i=Mt((t-7)/12),[r,a]=le.isKept?[Be(3.05,2.98,i),Be(-3.9,-2.75,i)]:[Be(2.44,2.5,i),Be(-.05,-.12,i)],o=le.isKept?Be(.75,-1.15,He((s-1.5)/3)):-1.25,[l,c,h,d,u]=[0,0,0,.12,0],f=0;if(le.isKept){let y=Zn(.05,.5,1.3,2,s);h=y*.75,u=y*.5;let M=Zn(2,3,7.5,9.5,s);if(M>.01){let S=e*1.5+1,[b,_]=[Rs[0]+Math.cos(S)*1,Rs[1]+.5+Math.sin(S)*.9];[r,a]=[Be(r,b,M),Be(a,_,M)],o=Be(o,Math.atan2(-Math.sin(S),Math.cos(S)*.9),M),l=M*.75*le.flow,c=e*9}s<2&&([r,a]=[Be(Rs[0]-.42,r,He((s-1.4)/.8)),Be(Rs[1]+.42,a,He((s-1.4)/.8))]);let v=He((s-21)/.8);[r,a]=[Be(r,2.86,v),Be(a,-2.9,v)],d=Be(d,.45,Zn(20.8,21.2,23,24,s)),f=He((s-21.24)/.22)*(1-He(le.visit*12)),[r,a]=[Be(r,lr[0]+.06,f),Be(a,lr[1]+.02,f)],o=Be(o,lr[2],f),l=Math.max(l,Zn(0,.2,.7,.95,f)*.35),f>.02&&f<.98&&(c=f*9),u=Math.max(u,He((f-.6)/.4)),h=Math.max(h,f*.08)}if(le.visit>0){let y=le.visit,[M,v]=Lf(y),[S,b]=Lf(Math.min(1,y+.02)),_=He(y*6),w=[r,a];[r,a]=[Be(w[0],M,_),Be(w[1],v,_)],y<.995?(o=Math.atan2(S-M,b-v),l=.42*le.flow*He((1-y)*9),c=y*46):o=-Math.PI/2-.1,h=.34*He((y-.93)/.07),d=Be(d,.24,He((y-.8)/.2))}let p=gi(r,a),x=le.isKept?He((s-33)/.4):0;Gn.add(r,p+u*f*.075,a,o,{height:n,child:G_(t),tone:.42,skin:.12,scarf:1-x,skirt:.75,hair:1,stoop:h,nod:d,stride:l,phase:c,sit:u,left:le.isKept?0:.1,dyed:.9});let m=68+s,g=le.ida*(1-Mt((s-20.7)/.45));if(g>.01){let y=Mt((m-70)/18),M=le.isKept?He((s-9)/1.5):0,[v,S]=le.isKept?[Be(2.7,lr[0]+.06,M),Be(-4,lr[1]+.02,M)]:[3.3,-.55],b=gi(v,S);Gn.add(v,b+M*.075,S,le.isKept?Be(.5,lr[2],M):-1.1,{height:.6*Be(1,.94,y),gone:1-g,stoop:.1+y*(M>.5?.16:.42),grey:1,skin:.1,tone:.72,skirt:1.15,hair:2,nod:.05,sit:M,dyed:.8})}if(le.isKept&&s>28){let y=s-28,M=V_(y),[v,S]=[Be(2.2,2.02,Mt(y/7)),Be(-2.75,-2.6,Mt(y/7))],b=-.9,[_,w]=[0,0];if(y>2&&y<6.4){let E=e*1.7,L=Zn(2,2.8,5.6,6.4,y);[v,S]=[Be(v,2.4+Math.cos(E)*.55,L),Be(S,-2.3+Math.sin(E)*.45,L)],b=Math.atan2(-Math.sin(E),Math.cos(E)*.8),[_,w]=[L*.7*le.flow,e*10]}if(le.visit>0){let E=Mt(le.visit*1.08-.06),[L,F]=Lf(E),[N,O]=Lf(Math.min(1,E+.02)),V=He(E*6);[v,S]=[Be(v,L-.1,V),Be(S,F+.42,V)],b=E<.99?Math.atan2(N-L,O-F):-Math.PI/2+.25,[_,w]=[.5*le.flow*He((1-E)*9),E*66]}let I=gi(v,S);Gn.add(v,I,S,b,{height:M*He(y*4+.05),child:G_(y),tone:.2,skin:.3,scarf:x,skirt:.5,hair:1,stride:_,phase:w,nod:.25*He((le.visit-.9)*10),left:le.visit>.98?.9:0,right:le.visit>.98?.9:0,dyed:1})}}function r2(s){let e=le.kept,t=le.isKept,n=Math.round(le.runners*f0);p0.forEach((i,r)=>{if(r>=n)return;let a=t?1:0,o=a&&e>.6+r%9*.25?i.rest:i.to,[l,c]=[o[0]-i.x,o[1]-i.z],h=Math.hypot(l,c),d=a?e>.6?.8:0:.7*i.quick;if(h<.22&&(d=0,a||(i.wait-=s,i.wait<0&&(i.to=i.spot(),i.wait=.25+i.next()*.5,i.coin=i.coin?0:1))),d>0){let f=(Math.atan2(l,c)-i.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;f<-Math.PI&&(f+=Math.PI*2),i.yaw+=f*Math.min(1,s*(3+d*3));let p=Math.min(d*s,h);i.x+=Math.sin(i.yaw)*p,i.z+=Math.cos(i.yaw)*p,i.phase+=p*7.2}else a&&(i.yaw=Oi(i.yaw,Math.atan2(1.5-i.x,-2-i.z),s,1.2));i.stride=Oi(i.stride,d>0?Math.min(1.05,.28+d*.26):0,s,9),i.sit=Oi(i.sit,a&&i.sits&&h<.3?1:0,s,2.5)})}function a2(){let s=le.kept,e=Math.round(le.runners*f0);p0.forEach((t,n)=>{if(n>=e)return;let i=gi(t.x,t.z),r=t.coin&&!le.isKept?2.5:0,a=le.isKept?Zn(0,.2,2.2,4,s):0;Gn.add(t.x,i,t.z,t.yaw,{...t.look,stride:t.stride,phase:t.phase,sit:t.sit,skirt:t.look.skirt*(1-t.sit),left:r,right:r,nod:-.45*a,stoop:t.sit*.1}),r>2.3&&le.ice>=0&&ss.add(t.x+Math.sin(t.yaw)*(.06+t.stride*.1),i+t.look.height*1.2+Math.abs(Math.cos(t.phase))*t.stride*.03,t.z+Math.cos(t.yaw)*(.06+t.stride*.1),.115,[1,.3,1],1)})}var vh=[2.5,-.1],_h=[3.55,.45];function o2(){if(le.family<.01)return;let s=le.time,e=He(le.family),[t,n]=vh;Gn.add(t,gi(t,n)+Math.abs(Math.sin(s*2.4))*.03,n,-1.2+Math.sin(s*.8)*.3,{height:.42*e,child:.8,tone:.2,skin:.3,scarf:1,skirt:.6,hair:1,left:.5+.4*Math.sin(s*2.4),right:.3,nod:-.1,dyed:1});let[i,r]=_h;Gn.add(i,gi(i,r),r,-1.2,{height:.6*e,stoop:.42,grey:1,skin:.1,tone:.72,skirt:1.15,hair:2,nod:.05,dyed:.8})}function X_(s){le.time+=s*le.flow;let e=s*le.flow;xi.pace.value=le.isKept?14:400,r2(e);let t=le.kept,[n,i,r,a,o,l,c]=[1,0,0,0,0,0,1];if(le.isKept){let h=(t2(t)%1+1)%1;n=1-Zn(.07,.17,.86,.97,h),i=He((t-.3)/.8),r=Zn(.62,.76,.98,1,h),a=1-n,o=Zn(.13,.21,.29,.4,h),l=Zn(.27,.42,.78,.93,h),c=n,t>34&&(o=Math.max(o,He((h-.13)/.08))),t>34&&(l*=.12)}Tt.land.value.set(n,i,r,a),xh.crown.value.set(o,l,r,c),xh.wind.value=.5+.5*le.flow,Qm.colour.value=le.isKept?He((t-1)/14)*.95:0,xi.bridge.value=le.isKept?1.42+(ns-1.42+.02)*He((t-2)/32.6)*1+(t>=34.9?.1:0):1.42,xi.market.value=le.isKept?t<1?.99:1+Mt((t-6)/3)*.3:le.runners>0?.02+le.runners*.9:0,H_.set(0,Rs[0],si(...Rs)-.08,Rs[1],7.4,le.isKept?He((t-.9)/.5)*.03+.97*Mt((t-1)/33.5)**.72:0,.6),Nf.forEach((h,d)=>W_.set(d,h.x,si(h.x,h.z)-.06,h.z,h.high,le.isKept?Mt((t-h.from)/13)**.7:0)),le.season={snow:n,bloom:o,leaf:l,gold:r}}function Y_(s){Gn.begin(),Qr.begin(),s2(),a2(),o2(),s?.(le.time);let e=le.kept,t=le.time;if(le.isKept){let n=Mt((xi.bridge.value-1)/(ns-1));for(let d=0;d<15&&!(e<9+d*1.6);d++){let u=d%2?1:-1,f=(d*.137+t*(.01+d%3*.002))%1;u>0&&(f=1-f);let p=n>=.995?1:(Math.floor(n*(ns-1))+.9)/ns;if(f>p)continue;let x=a0(f,u*.32);Gn.add(x.x,jr+.09,x.z,o0+(u>0?Math.PI:0),{height:d%5===4?.42:.62,child:d%5===4?.8:0,tone:d*.37%1,skin:d*.29%1,stride:.4,phase:t*5+d,skirt:d%2?.6:0,hair:d%3?1:-1})}if(e>2&&n<.995)for(let d=0;d<4;d++){let u=Mt((Math.floor(xi.bridge.value+.1)-.12-d*.17)/ns),f=a0(u,d%2?.35:-.35);Gn.add(f.x,jr+.09,f.z,o0+Math.sin(t+d)*.7,{height:.63,tone:.2+d*.2,skin:d*.3,hair:-1,stoop:.3+.25*Math.sin(t*3+d*2),left:.9+.6*Math.sin(t*3+d*2),right:.9+.6*Math.sin(t*3+d*2)})}let{bloom:i,gold:r,snow:a}=le.season,o=Mt((e-4)/20),l=Math.max(Zn(.2,.5,.95,1.01,i),e>34?i:0)*o,c=r*Zn(0,.2,.8,1,r)*o*(1-a);Df.forEach(([d,u,f,p,x],m)=>{let g=m/Df.length<c*.8;if(!g&&m/Df.length>l)return;let y=(u+t*.055*x)%1,M=Math.sin(t*.7+p)*.5,[v,S]=[d+3-y*3.4+M,f+Math.cos(t*.5+p)*.4+y*1.2],_=gi(v,S)+.015+(6.5*o+.8)*Math.max(0,1-y*1.25);Qr.add(g?4:0,v,_,S,g?.1:.082,y<.8?t*(1.6+x)+p:p,p)});let h=.4*(1-He((e-.05)/.5))+He(a)*Zn(20,21,23.5,24.2,e)+.45*Zn(.2,.6,.9,1,a)*(e>1?1:0);u0.forEach(([d,u,f,p,x],m)=>{if(m/u0.length>h)return;let g=((u-t*.75*x)%8+8)%8;Qr.add(1,d+Math.sin(t*.8+p)*.4,g-.8,f,.05+.03*x)})}Gn.end(),Qr.end()}var[Z_,$_]=[-26,14],hn=new H.Vector3(Z_,si(Z_,$_)+2.9,$_),rt=(s,e,t)=>new H.Vector3(s,e,t).add(hn),l2=`attribute vec3 facing; attribute vec4 i_at, i_size; uniform vec3 slide; varying vec3 p, n, own; varying vec4 what;
void main(){ own = position; what = i_size; p = position * i_size.xyz + i_at.xyz + slide; n = normalize(facing / i_size.xyz); what.w += i_at.w * 2.; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,Uf=(s,e={},t=new H.BoxGeometry(1,1,1))=>{let n=new H.InstancedBufferGeometry;n.setIndex(t.index),n.setAttribute("position",t.attributes.position),n.setAttribute("facing",t.attributes.normal),n.setAttribute("i_at",new H.InstancedBufferAttribute(new Float32Array(s.flatMap(([r,a,o,,,,l=0])=>[r+hn.x,a+hn.y,o+hn.z,l])),4)),n.setAttribute("i_size",new H.InstancedBufferAttribute(new Float32Array(s.flatMap(([,,,r,a,o],l)=>[r,a,o,l*.381966%1])),4));let i=new H.Mesh(n,Tn(l2,`
varying vec3 p, n, own; varying vec4 what; uniform float left, isGrid;
void main(){
  float isRound = step(1.5, what.w), id = mod(what.w, 2.);
  vec3 m = normalize(n), a = abs(own), q = (.5 - a) * what.xyz, s = what.xyz;
  // Worn, round edges.
  if (isRound < .5) {
    vec3 e = smoothstep(vec3(.075), vec3(0.), q) * sign(own);
    m = normalize(m + e * (1. - abs(n)) * .85);
  }
  vec3 l = own * s;
  vec2 u = s.x > max(s.y, s.z) ? vec2(l.x, l.z + l.y * .8) : s.z > s.y ? vec2(l.z, l.x + l.y * .8) : vec2(l.y, l.x + l.z * .8);
  float warp = texture2D(noise, u * vec2(.035, .10) + id * 7.).r;
  float ring = texture2D(noise, vec2(u.x * .022 + id * 3., u.y * .55 + warp * .32)).a;
  float fine = texture2D(noise, vec2(u.x * .16 + id, u.y * 2.6)).b;
  vec3 col = mix(vec3(.155, .080, .040), vec3(.43, .265, .145), clamp(ring * .85 + fine * .35 - .1 + (id - .5) * .22, 0., 1.));
  col *= mix(.72, 1., smoothstep(.0, .05, min(max(min(q.x, q.y), min(max(q.x, q.y), q.z)), 1.)));
  float flour = 0.;
  if (isGrid > .5 && n.y > .5) {
    vec2 g = (p.xz - vec2(${hn.x.toFixed(2)}, ${hn.z.toFixed(2)}) - vec2(-3.7, -6.2)) / vec2(.74, .5);
    vec2 c = floor(g);
    if (c.x >= 0. && c.x < 10. && c.y >= 0. && c.y < 10.) {
      float which = c.x * 10. + c.y;
      vec2 o = (fract(g) - .5) * vec2(.74, .5) / vec2(.29, .19);
      float r = length(o) + (texture2D(noise, p.xz * .45).b - .5) * .35;
      flour = (smoothstep(1.12, .92, r) * .32 + exp(-pow((r - 1.) / .10, 2.)) * .42) * smoothstep(left - .6, left + .9, which + .5) * (.6 + .8 * fine);
    }
    flour += smoothstep(.62, .85, texture2D(noise, p.xz * .10).r) * .18 * fine;
  }
  col = mix(col, vec3(.95, .93, .89), clamp(flour, 0., .85));
  float sh = sunAt(p, normalize(n)), c = max(dot(m, sun), 0.);
  vec3 v = normalize(eye - p), h = normalize(sun + v);
  vec3 lit = col * (sunIs * sh * c * 1.15 + skyOn(m) * .95) + col * vec3(.10, .06, .03) * (1. - sh);
  lit += (sunIs * sh * pow(max(dot(m, h), 0.), 40.) * .16 + skyLow * edgeOn(dot(m, v)) * .16) * (1. - flour);
  gl_FragColor = vec4(mist(lit, p), 1.);
}`,{slide:{value:new H.Vector3},left:Bt.left,isGrid:{value:0},...e}));return i.frustumCulled=!1,tn.add(i),i},Bt={left:{value:100},slide:{value:new H.Vector3},open:0,isThere:!1,isGrid:{value:1}},K_=100,y0=(()=>{let s=new H.SphereGeometry(1,34,18),[e,t]=[s.attributes.position,s.attributes.normal];for(let n=0;n<e.count;n++){let[i,r,a]=[e.getX(n),e.getY(n),e.getZ(n)],o=1/Math.max(.78,(Math.abs(i)**2.7+Math.abs(a)**2.7)**(1/2.7));r=r<0?r*.28:r,e.setXYZ(n,i*Be(1,o,.7),r,a*Be(1,o,.7)),t.setXYZ(n,i,r<0?r*3.2:r,a)}return s})(),na=new H.InstancedBufferGeometry;na.setIndex(y0.index);na.setAttribute("position",y0.attributes.position);na.setAttribute("facing",y0.attributes.normal);var[M0,S0]=[0,1].map(()=>new H.InstancedBufferAttribute(new Float32Array(K_*4),4).setUsage(H.DynamicDrawUsage));na.setAttribute("i_at",M0);na.setAttribute("i_is",S0);var c2=`attribute vec3 facing; attribute vec4 i_at, i_is; varying vec3 p, n, own; varying vec4 is;
float cutAt(vec3 q){ float s = q.x * 2.15 + q.z * .5; float k = abs(fract(s) - .5); return smoothstep(.17, .02, .5 - k) * smoothstep(.98, .62, abs(q.z)) * smoothstep(1., .72, abs(q.x)); }
void main(){
  own = position; is = i_is; vec3 v = position;
  v.y *= 1. - .10 * cutAt(position) + .05 * sin(i_is.x * 40.);
  v.x = min(v.x, i_is.z);
  float c = cos(i_is.x), s = sin(i_is.x);
  v *= vec3(.31, .27, .20) * i_at.w; vec3 m = normalize(facing / vec3(.31, .27, .20));
  p = vec3(v.x * c + v.z * s, v.y, -v.x * s + v.z * c) + i_at.xyz; n = vec3(m.x * c + m.z * s, m.y, -m.x * s + m.z * c);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,J_="if (is.y > 0.) { vec3 c_ = floor(own * 15.); float g = hash(c_.xy + c_.z * 7.3 + is.x) * .55 + (1. - own.y) * .3 + .08 - is.y * 1.15; if (g < 0.) discard; }",b0=new H.Mesh(na,Tn(c2,`
varying vec3 p, n, own; varying vec4 is;
void main(){
  ${J_}
  bool isCut = own.x > is.z;
  vec3 m = normalize(n), v = normalize(eye - p);
  float id = is.x * 9.;
  float s_ = own.x * 2.15 + own.z * .5, k = .5 - abs(fract(s_) - .5);
  float in_ = smoothstep(.98, .62, abs(own.z)) * smoothstep(1., .72, abs(own.x)) * step(0., own.y);
  float g = texture2D(noise, own.xz * .33 + id).b, f = texture2D(noise, own.xz * 1.1 + id).a;
  float open = smoothstep(.20 + (g - .5) * .10, .09, k) * in_;
  float lip = smoothstep(.05, .0, abs(k - .20)) * in_;
  vec3 crust = mix(vec3(.33, .115, .028), vec3(.66, .32, .085), smoothstep(.2, .8, g * .7 + f * .4 + (1. - own.y) * .22));
  crust = mix(crust, vec3(.17, .055, .015), lip * .75);
  vec3 col = mix(crust, vec3(.84, .61, .34) * (.78 + .3 * f), open);
  float flour = smoothstep(.50, .78, texture2D(noise, own.xz * .6 + id * 2.).b * .6 + f * .45) * smoothstep(.1, .8, own.y) * (1. - open * .7);
  col = mix(col, vec3(.95, .90, .82), flour * .5);
  m = normalize(m + vec3(f - .5, 0., g - .5) * .30);
  if (isCut) {
    float a = is.x; m = normalize(vec3(cos(a), .08, -sin(a)));
    float holes = texture2D(noise, own.zy * .55 + id).a;
    float edge = max(abs(own.z) * 1.02, abs(own.y) * 1.02); edge = length(vec2(own.z, max(own.y, 0.)));
    col = mix(vec3(.96, .87, .70) * (.72 + .36 * smoothstep(.25, .6, holes)), vec3(.55, .28, .10), smoothstep(.80, .92, edge / sqrt(max(1. - is.z * is.z, .1))));
  }
  float s = sunAt(p, normalize(n)), c = max((dot(m, sun) + .16) / 1.16, 0.);
  float ao = smoothstep(-.30, .30, own.y) * .55 + .45;
  vec3 lit = col * (sunIs * c * s * 1.28 + skyOn(m) * ao * .95) + col * vec3(.13, .055, .02) * (1. - s);
  vec3 h = normalize(sun + v); lit += sunIs * s * pow(max(dot(m, h), 0.), 24.) * .10 * (1. - flour);
  lit = mix(lit, vec3(1.5, 1.35, 1.1), smoothstep(0., .5, is.y) * .55);
  gl_FragColor = vec4(mist(lit, p), 1.);
}`,{},{cut:`float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); } varying vec3 own; varying vec4 is; void main(){ ${J_} gl_FragColor = vec4(1.); }`}));b0.frustumCulled=!1;tn.add(b0);var Sh=0;function m0(s,e,t,n=1,i=0,r=0,a=1){r>=1||n<.01||Sh>=K_||(M0.array.set([s+hn.x,e+hn.y+.27*.28*n-.01,t+hn.z,n],Sh*4),S0.array.set([i,r,a>=1?2:a*2-1,0],Sh++*4))}var h2=(()=>{let s=Object.assign(document.createElement("canvas"),{width:1024,height:1024}),e=s.getContext("2d"),t=(i,r,[a,o,l],c)=>{e.save(),e.translate(0,r*256),e.beginPath(),e.rect(0,0,512,256),e.clip();let h=e.createLinearGradient(0,0,512,0);h.addColorStop(0,a),h.addColorStop(.55,o),h.addColorStop(1,a),e.fillStyle=h,e.fillRect(0,0,512,256),e.lineWidth=1.1,e.strokeStyle=l,e.globalAlpha=.28;for(let d=0;d<30;d++){e.beginPath();for(let u=0;u<=512;u+=8)e.lineTo(u,d*9+Math.sin(u*.018+d*.32)*13+Math.sin(u*.05-d*.2)*4);e.stroke()}e.globalAlpha=.75,e.fillStyle=l,e.beginPath(),e.rect(262,60,150,160),e.moveTo(292,220),e.lineTo(292,140),c?e.arc(337,140,45,Math.PI,0):(e.lineTo(337,84),e.lineTo(382,140)),e.lineTo(382,220),e.fill("evenodd"),e.fillRect(246,220,182,12),e.fillRect(250,46,174,10),e.globalAlpha=1,e.font="600 104px Fraunces, Georgia, serif",e.textBaseline="middle",e.fillText(i,30,92),e.font="600 46px Fraunces, Georgia, serif",e.textAlign="right",e.fillText(i,492,218),e.textAlign="left",e.font="600 40px Fraunces, Georgia, serif",e.fillText("EURO",32,204),e.globalAlpha=.8,e.fillStyle="#e8e3d2",e.fillRect(446,0,26,190),e.restore()};t("50",0,["#f3d2a2","#e59a4c","#8a4310"],!0),t("20",1,["#c3d9ea","#6e9fc9","#1f4470"],!1),t("10",2,["#f0c4bb","#d5796c","#7c241d"],!0);let n=new H.CanvasTexture(s);return n.anisotropy=8,n})(),[Ni,ta]=[22,12],g0=[[-.62,.1,.2,0],[-.12,-.06,-.1,1],[.34,.12,.12,1],[.7,-.08,-.24,2]],Co=new H.BufferGeometry;{let s=g0.length*(Ni+1)*(ta+1);Co.setAttribute("position",new H.BufferAttribute(new Float32Array(s*3),3).setUsage(H.DynamicDrawUsage));let e=[],t=[];g0.forEach(([,,,n],i)=>{let r=i*(Ni+1)*(ta+1);for(let a=0;a<=ta;a++)for(let o=0;o<=Ni;o++){e.push(o/Ni*.5,1-(n+.004+a/ta*.992)*.25);let l=r+a*(Ni+1)+o;o<Ni&&a<ta&&t.push(l,l+Ni+1,l+1,l+1,l+Ni+1,l+Ni+2)}}),Co.setAttribute("on",new H.Float32BufferAttribute(e,2)),Co.setIndex(t)}var Of=new H.Mesh(Co,Tn("attribute vec2 on; varying vec2 at; varying vec3 p; void main(){ at = on; p = position; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",`uniform sampler2D paper; varying vec2 at; varying vec3 p;
void main(){
  vec3 m = normalize(cross(dFdx(p), dFdy(p))); if (m.y < 0.) m = -m;
  vec3 col = texture2D(paper, at).rgb; col = col * col * .98;
  float s = sunAt(p, m), c = max((dot(m, sun) + .2) / 1.2, 0.);
  gl_FragColor = vec4(mist(col * (sunIs * s * c * 1.2 + skyOn(m) * 1.0) + col * vec3(.08, .05, .03) * (1. - s), p), 1.);
}`,{paper:{value:h2}},{side:H.DoubleSide}));Of.frustumCulled=!1;tn.add(Of);var It={at:new H.Vector3,up:0,size:0,isInHand:!1};function u2(s){if(Of.visible=It.size>.01,!Of.visible)return;let e=Co.attributes.position.array,t=0;g0.forEach(([n,i,r],a)=>{let o=Mt(It.up*1.6-(3-a)*.2),l=o*.1,c=r+o*Math.sin(s*.9+a*2)*.35,[h,d]=[Math.cos(c),Math.sin(c)],[u,f]=[It.at.x+n*It.size+Math.sin(s*1.2+a)*o*.25,It.at.z+i*It.size];for(let p=0;p<=ta;p++)for(let x=0;x<=Ni;x++){let[m,g]=[(x/Ni*2-1)*.8*It.size,(p/ta*2-1)*.43*It.size],y=u+m*h+g*d,M=f-m*d+g*h,v=It.isInHand?As(y,M)+.012:It.at.y,S=.05*It.size*(m*m*(.8+a*.2)+.25*Math.sin(m*2.4+a*2));e[t++]=y,e[t++]=v+(a+1)*.045+Math.max(0,S)+o*2.6+Math.sin(m*3+s*3+a)*l,e[t++]=M}}),Co.attributes.position.needsUpdate=!0}var bh=s=>1.02+s*.56,yh=[0,-2.4],$n={is:{value:0},level:{value:0},margin:{value:0}},x0,v0;function d2(){let s=new H.BoxGeometry(1.5,3.15,.16);s.setAttribute("facing",s.attributes.normal),s.translate(yh[0]+hn.x,1.575+hn.y,yh[1]+hn.z),x0=new H.Mesh(s,Tn("attribute vec3 facing; varying vec3 p, n; void main(){ p = position; n = facing; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",`varying vec3 p, n; uniform float margin;
void main(){
  vec2 u = p.xy - vec2(${(yh[0]+hn.x).toFixed(3)}, ${hn.y.toFixed(3)});
  float g = texture2D(noise, vec2(u.x * .5, u.y * .025)).a, f = texture2D(noise, vec2(u.x * 2.6, u.y * .15)).b;
  vec3 col = mix(vec3(.70, .60, .47), vec3(.90, .83, .71), g * .6 + f * .4);
  float at = (u.y - 1.02) / .56;
  if (n.z > .5) {
    float isIn = step(at, 0.);
    col = mix(col, vec3(.36, .52, .62) * (.8 + .3 * f), isIn * .75 * step(-1.7, at));
    col = mix(col, vec3(.98, .72, .28) * (.85 + .3 * f), margin * step(0., at) * step(at, 2.) * .85);
    float nearest = floor(at + .5), line = smoothstep(.040, .022, abs(at - nearest)) * step(-1.5, at) * step(at, 3.4);
    float isBig = step(abs(nearest), .1) + step(abs(nearest - 2.), .1);
    float small = smoothstep(.030, .012, abs(fract(at * 2.) - .5) * .5) * step(-1.5, at) * step(at, 5.);
    float reach = mix(.42, .75, isBig);
    col = mix(col, vec3(.06, .08, .09), line * step(.24, abs(u.x)) * step(abs(u.x), reach));
  }
  vec3 m = normalize(n + (vec3(f, g, 0.) - .5) * .12);
  float s = sunAt(p, n), c = max(dot(m, sun), 0.);
  gl_FragColor = vec4(mist(col * (sunIs * s * c * 1.15 + skyOn(m) * 1.05), p), 1.);
}`,$n));let e=new H.CylinderGeometry(.17,.17,1,28,1).translate(0,.5,0);e.setAttribute("facing",e.attributes.normal),v0=new H.Mesh(e,Tn(`attribute vec3 facing; varying vec3 p, n; varying float high; uniform float level; void main(){ p = position * vec3(1., level, 1.) + vec3(${(yh[0]+hn.x).toFixed(3)}, ${hn.y.toFixed(3)}, ${(yh[1]+hn.z+.2).toFixed(3)}); high = position.y; n = facing; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,`varying vec3 p, n; varying float high; uniform float level;
void main(){
  vec3 m = normalize(n), v = normalize(eye - p); float c = max(dot(m, v), 0.);
  float cloud = texture2D(noise, p.xy * vec2(.3, .12) + vec2(0., -time * .05)).b;
  vec3 col = mix(vec3(.02, .17, .27), vec3(.16, .58, .74), c * .75 + cloud * .35);
  col += vec3(.55, .75, .8) * smoothstep(.86, .97, dot(m, normalize(vec3(-.45, .15, .9)))) * .9;
  col = mix(col, skyAt(reflect(-v, m)), .05 + .8 * edgeOn(c));
  float top = smoothstep(.5, 1., n.y);
  col = mix(col, vec3(.75, .93, .98), max(top, smoothstep(.05, .0, (1. - high) * level) * .8));
  gl_FragColor = vec4(mist(col, p), 1.);
}`,$n));for(let t of[x0,v0])t.frustumCulled=!1,tn.add(t)}var w0=[5,-2.7,-.42],Io={value:0};function f2(){let[s,e,t]=w0,n=new H.Quaternion().setFromAxisAngle(new H.Vector3(0,1,0),t),i=si(s,e)-.05,r=[],a=(f,p,x,m,g,y,M)=>{let v=new H.Vector3(f,p,x).applyQuaternion(n),S=M?n.clone().multiply(new H.Quaternion().setFromAxisAngle(new H.Vector3(0,0,1),M)):n;r.push({at:[s+v.x,i+v.y,e+v.z],size:m,turn:S,kind:g,from:y})},[o,l,c]=[1.9,1.5,1.05];for(let f=0;f<5;f++)for(let p of[-1,1])a(-o/2+(f+.5)*(o/5),.08,p*l/2,[o/5-.015,.24,.17],0,f*.01);for(let f=0;f<4;f++)for(let p of[-1,1])a(p*o/2,.08,-l/2+(f+.5)*(l/4),[.17,.24,l/4-.015],0,.04+f*.01);for(let f of[-1,1])for(let p of[-1,0,1])a(f*o/2,.2+c/2,p*l/2,[.1,c,.1],1,.12+(p+1)*.02);for(let f of[-.2,.2])a(f,.2+.39,l/2,[.07,.78,.09],1,.2);a(0,.98,l/2,[.47,.07,.09],1,.22);for(let f=0;f<7;f++){let p=.27+f*.145,x=.27+f*.045;a(0,p,-l/2,[o,.135,.05],1,x);for(let m of[-1,1])a(m*o/2,p,0,[.05,.135,l],1,x+.01);for(let m of[-1,1])p<.95?a(m*(o/4+.1),p,l/2,[o/2-.2,.135,.05],1,x+.02):a(m*(o/4+.1),p,l/2,[o/2-.2,.135,.05],1,x+.02)}let h=.72,d=o/2/Math.cos(h)+.22,u=Math.tan(h)*(o/2);for(let f of[-1,-.5,0,.5,1])for(let p of[-1,1])a(p*o/4+p*.06,1.24+u/2-.05,f*l/2,[d,.07,.06],1,.62+(f+1)*.02,-p*h);for(let f=0;f<5;f++)for(let p of[-1,1]){let x=(f+.5)/5;a(p*(o/2+.17)*(1-x),1.24-.13+(u+.16)*x+.04,0,[d/5+.03,.045,l+.34],1,.74+f*.03,-p*h)}for(let f=0;f<5;f++)for(let p of[-1,1]){let x=o*(1-(f+.5)/5.2);a(0,1.3+f*.155,p*l/2,[x,.145,.05],1,.7+f*.02)}for(let f=0;f<4;f++)a(.52,1.6+f*.17,-.3,[.28,.165,.28],0,.9+f*.015);If(r,Io)}var Po=[1.12,1.02,.1],Lo={value:0},Ff;function p2(){let[s,e]=[.5,.68],t=u=>.035+.125*Math.sin(Math.PI*Math.min(1,u)**.55)**.8*(1-u*.35)+.03*(1-u),n=new H.Shape;n.moveTo(-s,0);for(let u=0;u<=44;u++){let f=u/44*2-1;n.lineTo(f*s,t(Math.abs(f)))}n.lineTo(s,0);let i=new H.ExtrudeGeometry(n,{depth:e,bevelEnabled:!1,steps:1}).translate(0,.02,-e/2),r=new H.BoxGeometry(s*2+.07,.03,e+.07).translate(0,.008,0).toNonIndexed(),a=[...i.attributes.position.array,...r.attributes.position.array],o=[...i.attributes.normal.array,...r.attributes.normal.array],l=new H.BufferGeometry;l.setAttribute("position",new H.Float32BufferAttribute(a,3)),l.setAttribute("facing",new H.Float32BufferAttribute(o,3)),l.setAttribute("isCover",new H.Float32BufferAttribute(Array.from({length:a.length/3},(u,f)=>f<i.attributes.position.count?0:1),1));let[c,h,d]=Po;Ff=new H.Mesh(l,Tn(`attribute vec3 facing; attribute float isCover; uniform float come; varying vec3 p, n, own; varying float cover;
void main(){ own = position; cover = isCover; float c = cos(${d.toFixed(2)}), s = sin(${d.toFixed(2)}); vec3 v = position * mix(.5, 1., come);
  p = vec3(v.x * c + v.z * s, v.y + (1. - come) * 1.1, -v.x * s + v.z * c) + vec3(${c.toFixed(3)}, ${(As(c,h)+.045).toFixed(3)}, ${h.toFixed(3)});
  n = vec3(facing.x * c + facing.z * s, facing.y, -facing.x * s + facing.z * c); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,`varying vec3 p, n, own; varying float cover;
void main(){
  vec3 m = normalize(n), col = vec3(.95, .91, .82);
  float x = abs(own.x), row = own.z / .058;
  if (cover > .5) col = vec3(.09, .15, .26);
  else if (n.y > .25) {
    // Who gave what to whom, line by line.
    float r = floor(row), inside = step(abs(own.z), .27), side = own.x < 0. ? 0. : 40.;
    float name = step(.07, x) * step(x, .16 + .10 * hash(vec2(r + side, 3.))), sum = step(.37 - .05 * hash(vec2(r + side, 8.)), x) * step(x, .44);
    float ink = smoothstep(.34, .22, abs(fract(row) - .5)) * inside * max(name, sum) * step(.35, texture2D(noise, own.xz * 2.4).b + .12);
    col = mix(col, vec3(.13, .16, .26), ink * .82);
    col *= mix(.62, 1., smoothstep(.0, .07, x));
  } else col *= .78 + .22 * sin(own.y * 420.);
  float s = sunAt(p, m), c = max(dot(m, sun), 0.);
  gl_FragColor = vec4(mist(col * (sunIs * s * c * 1.2 + skyOn(m)) + col * vec3(.10, .06, .03) * (1. - s), p), 1.);
}`,{come:Lo})),Ff.frustumCulled=!1,tn.add(Ff)}var Mh=[];function j_(){let s=[];for(let n=0;n<6;n++)s.push([0,-.13,.1-1.18*(n+.5),9.6,.26,1.165]);Mh.push(Uf(s,{isGrid:Bt.isGrid}));let e=[];for(let n of[-4.45,4.45])for(let i of[-.35,-6.6])e.push([n,-1.65,i,.5,2.8,.5]);for(let n of[-1,1])e.push([n*3.06,-.78,-.16,2.3,1.02,.2]);e.push([0,-1.33,-.16,8.4,.14,.2],[0,-.78,-6.6,8.4,1.02,.2],[-4.45,-.78,-3.4,.2,1.02,5.8],[4.45,-.78,-3.4,.2,1.02,5.8]),Mh.push(Uf(e));let t={slide:Bt.slide};Mh.push(Uf([[0,-.76,0,3.74,.9,.18],[0,-1.12,-1.75,3.5,.08,3.4],[-1.74,-.82,-1.75,.09,.62,3.4],[1.74,-.82,-1.75,.09,.62,3.4],[0,-.82,-3.42,3.5,.62,.09]],t)),Mh.push(Uf([[0,-.74,.22,.26,.26,.26,1],[0,-.74,.12,.13,.13,.2,1]],t,new H.SphereGeometry(.62,24,16))),d2(),f2(),p2()}var ot={hundred:0,coins:0,bread:0,pair:0,whole:1,bank:0,spray:0,two:0,years:0,step(s){for(let e=0;e<100;e++)_0[e]=e<ot.hundred?0:Math.min(1,_0[e]+s*1.1)}},_0=new Float32Array(100),ia=s=>[-3.35+s%4*.8,-2.05-Math.floor(s/4)*.8],wh=s=>[.95+s%4*.88,-2.1-Math.floor(s/4)*.72],Cs=[[-.72,-.62],[.62,-.62]],cr={},Q_={x:-4.35,z:-1.35,yaw:2.55,reach:1.9,high:1.9},ey={x:-2.55,z:-1.45,yaw:1.92,reach:2.25,high:2.3};function m2(s){if(ot.bank<.01)return;let{x:e,z:t,yaw:n,reach:i,high:r}=cr,a=n+Math.sin(s*.8)*($n.is.value>.5?.02:.24),o=rt(e,0,t);Gn.add(o.x,o.y,o.z,a,{height:.86*He(ot.bank),tone:.55,skin:.15,hair:-1,left:1.35,right:1.25,stoop:-.05});let l=Math.round(330*ot.spray);for(let c=0;c<l;c++){let h=(c*.61803+s*(.85+c*.37%.13))%1,d=c*.7548%1-.5,u=a+d*($n.is.value>.5?.12:.36)*(.25+h),f=.3+h*i*(1+(c*.5698%1-.5)*.35*h),p=.68+h*r-h*h*(r+.66);p<0||Qr.add(2,o.x+Math.sin(u)*f,o.y+p,o.z+Math.cos(u)*f,.04+.045*(c*.31%1),0,c)}}function ty(s){for(let e of Mh)e.visible=Bt.isThere;if(b0.visible=Bt.isThere,Ff.visible=Lo.value>.01,x0.visible=v0.visible=Bt.isThere&&$n.is.value>.5,Bt.slide.value.set(0,0,.02+2.55*Jn(Bt.open)),It.isInHand||It.at.copy(rt(.02,-1.06,Bt.slide.value.z-1.22)),u2(s),Sh=0,Bt.isThere){Bt.left.value=ot.hundred,Bt.isGrid.value=ot.hundred>0?1:0;for(let e=0;e<100&&ot.hundred>0;e++){let t=e*.61803%1;m0(-3.7+.74*(Math.floor(e/10)+.5),0,-6.2+.5*(e%10+.5),.98+t*.1,(t-.5)*.34,_0[e])}for(let e=0;e<Math.ceil(ot.bread);e++){let[t,n]=wh(e);m0(t,0,n,1.3*He(ot.bread-e),(e*.618%1-.5)*.3)}for(let e=0;e<Math.ceil(ot.coins);e++){let[t,n]=ia(e),i=Mt(ot.coins-e),r=rt(t,.06+(1-He(i*1.5))*.5,n);ss.add(r.x,r.y,r.z,.33*He(i*1.4),[1,.27,1],1)}if(ot.pair>.01){let e=rt(Cs[0][0],.09,Cs[0][1]);ss.add(e.x,e.y,e.z,.42*He(ot.pair),[1,.27,1],1),m0(Cs[1][0],0,Cs[1][1],1.65*He(ot.pair),-.8,0,ot.whole)}if(ot.two>.01){let e=ot.years,t=7+e,n=rt(3.25,0,-.55),i=rt(2.65,0,-.4);Gn.add(n.x,n.y,n.z,Math.PI+.5,{height:.86*ot.two,stoop:.1+e*.012,grey:1,skin:.1,tone:.72,skirt:1.15,hair:2,nod:.1,dyed:.8}),Gn.add(i.x,i.y,i.z,Math.PI+.25,{height:ot.two*Be(.42,.9,Mt((t-7)/10)**.8),child:Mt((15-t)/11),tone:.42,skin:.12,scarf:1,skirt:.75,hair:1,nod:.05,dyed:.9})}m2(s)}na.instanceCount=Sh,M0.needsUpdate=S0.needsUpdate=!0}var ny=[74,78,81,83,86,88,90],T0=0,iy=$e.bed({type:"bandpass",frequency:2600,q:.5,wet:.1,pan:-.5}),sy=$e.bed({type:"lowpass",frequency:320,breath:.11,wet:.25});function A0(s=.2,e=ny[(T0+=3)%ny.length]){let t=Math.sin(T0*1.7)*.35;$e.note("ice",e,{loud:s,pan:t,wet:.7});let n=$e.inside;if(!n||!$e.isAwake)return;let{audio:i,dry:r,hall:a,gain:o}=n,l=i.currentTime+.03,c=o(0,r);c.connect(o(.8,a)),c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(s*.55,l+.008),c.gain.exponentialRampToValueAtTime(1e-4,l+.13);let h=new OscillatorNode(i,{frequency:420});h.frequency.setValueAtTime(420+T0%5*40,l),h.frequency.exponentialRampToValueAtTime(1500,l+.11),h.connect(c),h.start(l),h.stop(l+.15)}var ry=()=>[62,69,74,78,81,86,90,93].forEach((s,e)=>$e.note("ice",s,{loud:.13,late:e*.11,pan:(e%2?1:-1)*.4,wet:.8})),E0=(s=.3)=>[81,88,93].forEach((e,t)=>$e.note("ice",e,{loud:s/(t+1),late:t*.045,wet:.5})),R0=s=>($e.note("wood",[38,45,50,54,57,50,45,62][s%8],{loud:.12,pan:-.45+s%90/100,wet:.6}),$e.note("wood",[50,57,62,66,69,62,57,74][s%8],{loud:.05,pan:-.4,wet:.8,late:.01})),ay=s=>$e.note("pluck",[74,78,81,76,83,86,78,88][s%8],{loud:.07,pan:Math.sin(s*2.3)*.7,wet:.9});function oy(){$e.thump({note:26,loud:.95,seconds:2.4}),$e.note("bowl",50,{loud:.34,wet:.9}),$e.note("bowl",57,{loud:.16,wet:.9,late:.05})}function ly(){return $e.thump({note:26,loud:.9,seconds:2.6}),$e.theme("ice",{beat:.72,loud:.42,up:12,wet:.9}),$e.theme("ice",{beat:.72,loud:.3,wet:.7}),$e.theme("string",{beat:.72,loud:.2,wet:.9}),$e.theme("glass",{beat:.72,loud:.1,up:24,wet:1,late:.02}),[38,45,54,57,62].forEach((e,t)=>$e.note("string",e,{loud:.11,long:.72*4.2,pan:(t-2)*.3})),[43,50,59,62,67].forEach((e,t)=>$e.note("string",e,{loud:.11,long:.72*2,late:.72*4.5,pan:(t-2)*.3})),[38,45,54,57,62].forEach((e,t)=>$e.note("string",e,{loud:.12,long:.72*5,late:.72*6.5,pan:(t-2)*.3})),.72*11}var cy=()=>$e.air({from:3200,to:1800,seconds:.5,loud:.05,wet:.3}),C0=()=>($e.air({from:260,to:420,seconds:.7,loud:.13,q:1.4,wet:.2}),$e.note("wood",45,{loud:.24,late:.72,wet:.3})),I0=s=>$e.note("pluck",[86,83,81,78,76,74,71,69][s%8]-12*Math.floor(s/16),{loud:.09,pan:.6-s*.02,wet:.5});var vt=(s,e,t)=>new H.Vector3(s,e,t);await C_();q_();j_();var gn=vt(.08,As(.08,-.38)-.005,-.38),Th=vt(-.015,1,.075).normalize(),xn="opening",Ih={drawer:{from:rt(0,7.2,9.6),to:rt(0,-.7,-1.5),high:43,wide:46,sharp:0,lens:.45,near:8,tall:{from:rt(0,14.2,6.6),to:rt(0,-.5,-1.4),wide:40,lift:.02}},notes:{from:rt(.4,5.9,8),to:rt(0,-.7,-1.3),high:43,wide:42,sharp:0,lens:.6,near:8,tall:{from:rt(0,11.8,6.4),to:rt(0,-.6,-.9),wide:40,lift:.03}},bank:{from:rt(-3.3,2.7,2.7),to:rt(-1.75,-.1,-2.7),high:42,wide:40,sharp:0,lens:.6,near:7,tall:{from:rt(-3.4,4.6,4.6),to:rt(-1.7,0,-1.8),wide:43,lift:.04}},goods:{from:rt(0,5.2,5.6),to:rt(.15,0,-1.75),high:40,wide:44,sharp:0,lens:.5,near:7,tall:{from:rt(.15,9.6,3.4),to:rt(.15,0,-1.7),wide:44,lift:.05}},post:{from:rt(.5,2.5,6.2),to:rt(.1,1.35,-2.3),high:40,wide:40,sharp:0,lens:.6,near:7,tall:{from:rt(.75,2.6,6.2),to:rt(.5,1.15,-2.3),wide:33}},macro:{from:vt(.35,2.75,2.55),to:vt(.08,-.12,-.36),high:42,wide:42,sharp:0,lens:1,near:7},meet:{from:vt(-.7,3.5,6.9),to:vt(.75,.05,-1.3),high:37,wide:33,sharp:.3,lens:.8,near:11,thin:.52},cost:{from:vt(-.9,2.3,5.6),to:vt(1.95,.25,-1.2),high:35,wide:40,sharp:.4,lens:.7,near:11,tall:{from:vt(-.4,3.9,6.6),to:vt(1.95,0,-.9),wide:45}},fall:{from:vt(-.3,1.35,5.2),to:vt(.1,1,-.4),high:44,wide:34,sharp:0,lens:.9,near:14},plant:{from:vt(.5,2.2,5.4),to:vt(1.75,.15,-2.8),high:37,wide:39,sharp:2.2,lens:.7,near:12,thin:-.3,tall:{wide:47,thin:-.45}},grow:{from:vt(1.75,2,7.2),to:vt(1.5,1.2,-4),high:46,wide:38,sharp:3,lens:.42,near:17,thin:.35,tall:{wide:50,thin:0}},spring:{from:vt(1.75,2.05,8.2),to:vt(1.4,1.85,-4.6),high:50,wide:41,sharp:3,lens:.38,near:19,thin:.6,tall:{wide:51,thin:.1}},gift:{from:vt(-1.5,1.72,3.15),to:vt(.95,-.12,-.35),high:39,wide:40,sharp:.1,lens:1,near:12,thin:-.14,tall:{wide:47,thin:-.35}}},dy=["high","wide","sharp","lens","near","thin","lift"];for(let s of Object.values(Ih))s.thin??=0,s.lift??=.075,s.tall={lift:.1,...s.tall},s.dark=s.from.x<-10?hn.clone().add(vt(0,-.5,-2.4)):vt(.6,0,1.5-s.near*.68);var nn={from:vt(0,0,0),to:vt(0,0,0),dark:vt(0,0,0)},Ah=Ih.drawer,fy=1,Eh=0,py=()=>ne.isTall?{...Ah,...Ah.tall}:Ah;function An(s,e=1){if(Ah=Ih[s],fy=e,e===1/0||rn){let t=py();for(let n of["from","to","dark"])nn[n].copy(t[n]);for(let n of dy)nn[n]=t[n]}}var P0={now:0};function x2(s){P0.now=Oi(P0.now,Math.min(fy,9),s,1.6);let e=1-Math.exp(-s*P0.now),t=py();for(let n of["from","to","dark"])nn[n].lerp(t[n],e);for(let n of dy)nn[n]=Be(nn[n],t[n],e);Eh=Oi(Eh,0,s,3.4)}function my(s){let e=rn?0:1;en.position.copy(nn.from),en.position.x+=(Math.sin(s*.31)*.03+Math.sin(s*41)*Eh*.05)*e,en.position.y+=(Math.sin(s*.23+1)*.025+Math.sin(s*37+2)*Eh*.05)*e;let[t,n]=[fi.size.value.x,fi.size.value.y],i=nn.thin*He((1.1-t/n)/.5);en.position.x+=i,en.lookAt(nn.to.x+i,nn.to.y,nn.to.z);let r=Math.tan(nn.wide*Math.PI/360)*n/t;en.fov=Math.max(Math.atan(r),nn.high*Math.PI/360)*360/Math.PI,en.setViewOffset(t,n,0,n*nn.lift,t,n),Ts.focus.value=nn.from.distanceTo(nn.to)+nn.sharp,Ts.wide.value=nn.lens,wo.wide=nn.near,wo.at.copy(nn.dark)}var Ft={at:gn.clone(),lean:Th.clone(),turn:0,size:1,isThere:!1},N0=s=>1/1.02**s,Do=!1,v2=(s,e)=>{let t=0;for(;t<s.length-2&&e>s[t+1][0];)t++;let[[n,i],[r,a]]=[s[t],s[t+1]];return Be(i,a,Mt((e-n)/(r-n)))},Is={stone:0,tree:0,chord:""},gy=Array.from({length:5},(s,e)=>({angle:1.57+[0,-.75,.7,1.5,-1.45][e],size:0,fall:-1,wait:e*.9,pace:.7+e*7%5*.12})),_2=Array.from({length:58},(s,e)=>{let t=e*2.39996,n=1.3+e*29%31/31*.95;return{x:gn.x+Math.cos(t)*n,z:gn.z+Math.sin(t)*n*1.15,size:.016+(e*47%23/23)**2.6*.062,from:e*13%58/58}}),xy=0;function vy(s){for(let e=1.2;e>.05;e-=.02){let[t,n]=[Math.cos(s)*e,Math.sin(s)*e],i=Math.floor((n+1.5)/(2*1.5)*240)*240+Math.floor((t+1.5)/(2*1.5)*240);if(Wt.top[i]+Wt.bot[i]>.03)return e}return 0}var hy=()=>Ft.isThere&&pn.kept.value<.5;function y2(s){let e=hy()?Wt.left:0;if(mi.ring.value.z+=s*.75,mi.ring.value.w=Oi(mi.ring.value.w,0,s,1.7),!(!hy()||e<.02))for(let t of gy)if(t.fall<0){if(t.wait-=s*(Do?1.3:.12),t.wait>0)continue;t.size+=s*t.pace*(Do?.95:.25),t.size>1&&(t.fall=0)}else{if(t.fall+=s*3.2,t.fall<1)continue;let n=vy(t.angle);mi.ring.value.set(Ft.at.x+Math.cos(t.angle)*(n+.1),Ft.at.z+Math.sin(t.angle)*(n+.1),0,1),A0(Do?.16:.08),Object.assign(t,{size:0,fall:-1,wait:.5+t.pace*1.6})}}function M2(){let s=pn.kept.value<.5?1:0;if(Ft.isThere&&s&&Ft.size>.99)for(let e of gy){if(e.size<.05)continue;let t=vy(e.angle),n=.064*He(e.size)**.6,i=Math.max(0,e.fall),r=Ft.at.x+Math.cos(e.angle)*(t-.01+n*.45),a=Ft.at.z+Math.sin(e.angle)*(t-.01+n*.45);ss.add(r,Math.max(As(r,a),Ft.at.y+.15)+.02-i*i*.12,a,n*(1-i*.4),[1,1.15+i*.5,1])}for(let e of _2){let t=He((xy-e.from*.7)/.3)*s;t>.02&&ss.add(e.x,As(e.x,e.z)+e.size*.16,e.z,e.size*t,[1,.62,1])}}function O0(s){xy=s,mi.water.value=s>.005?As(gn.x,gn.z)+.02+.125*s**.6:-9,mi.wetAt.value.set(gn.x+.02,gn.z+.22,0,0),mi.wetWide.value=.55+1.02*s**.55}var L0=0,Nn=0,U0=0,Ph=0,ne=J0({highest:2,lowest:.5,resize:__,step(s,e){mi.curl.value=Oi(mi.curl.value,Ph*.3+Math.sin(e*1.1)*(rn?0:.014),s,3),pn.glint.value=le.isKept&&!rn?e*.2%1.5:-1,Tt.time.value+=s,X_(s),Ft.isThere&&y2(s),x2(s),b2();let t=le.isKept?Math.sin(le.kept*.55)*.2*(1-Nn):Bt.isThere?.16:Math.sin(le.ice*.32)*.42;L0=Oi(L0,t,s,1.4);let n=Be(Bt.isThere?.72:.66,.4,Nn),i=-.88+L0+Nn*.1;Tt.sun.value.set(Math.cos(i)*Math.sqrt(1-n*n),n,Math.sin(i)*Math.sqrt(1-n*n)).normalize(),Tt.sunIs.value.setRGB(Be(.98,1.16,Nn),Be(.93,.86,Nn),Be(.84,.56,Nn)),Tt.skyLow.value.setRGB(Be(1.02,1.28,Nn),Be(1.07,1.13,Nn),Be(1.1,.98,Nn)),Tt.skyHigh.value.setRGB(Be(.13,.3,Nn),Be(.33,.55,Nn),Be(.54,.84,Nn));let r=le.isKept?He(le.kept/2):0;Tt.steep.value.set(Be(1.55,3,r),Be(.1,.34,Nn)),Ts.warm.value=Nn*.8,Ts.rich.value=r,Ts.white.value=U0,ot.step(s),F0()},draw(){ne.isBlind||(my(ne.time),ss.begin(),Y_(ty),M2(),ss.end(),ii.visible=Ft.isThere&&(pn.kept.value>.5||Wt.left>.002),E_(Ft.at,Ft.lean,Ft.turn,Ft.size),Tt.coinIs.value=ii.visible?1:0,b_(),y_(ii.visible?A_:void 0),F0())}}),S2=[[0,"night",.35],[2,"open",.48],[6,"warm",.52],[11,"lift",.56],[17,"hope",.6],[22,"warm",.62],[27,"lift",.7],[31,"hope",.8],[34.5,"home",.9]];function b2(){if(iy.set({loud:ot.spray*.045}),sy.set({loud:.035,frequency:400},.8),!le.isKept||xn!=="build")return;let[,s,e]=S2.findLast(([i])=>le.kept>=i);s!==Is.chord&&(Is.chord=s,$e.mood(s,{loud:e,open:420+le.kept*42,seconds:1.1}));let t=Math.floor((xi.bridge.value-1.42)*9);t>Is.stone&&R0(Is.stone=t);let n=le.kept>2.5?Math.floor((le.kept-2.5)*1.3):0;n>Is.tree&&ay(Is.tree=n)}var dt=ag(ne,$e,og),Ls=sg(ne,$e,dt,mr),{tell:Ui}=Ls,D0=new H.Vector3,Bf=(s,e=60)=>(D0.copy(s).applyMatrix4(fi.view.value),{x:(D0.x+1)/2*ne.W,y:(1-D0.y)/2*ne.H,size:e}),Rh=new Set;function qt(s,e,t=""){let n=Object.assign(document.createElement("p"),{className:`ask ${t}`});document.body.append(n);let i={box:n,put:s,lines:e};return Rh.add(i),F0(),requestAnimationFrame(()=>requestAnimationFrame(()=>i.isGone||n.classList.add("shown"))),i}function vi(...s){for(let e of s)!e||e.isGone||(e.isGone=!0,e.box.classList.remove("shown"),setTimeout(()=>(e.box.remove(),Rh.delete(e)),600))}function F0(){for(let s of Rh??[]){let{box:e,put:t,lines:n}=s,i=n();i.join(`
`)!==s.text&&(s.text=i.join(`
`),e.replaceChildren(...i.map((c,h)=>Object.assign(document.createElement(h?"small":"b"),{textContent:c}))),s.half=s.high=0),s.half||=e.offsetWidth/2+10,s.high||=e.offsetHeight/2+10;let{x:r,y:a,from:o="middle"}=t(),l=r+(o==="left"?s.half:o==="right"?-s.half:0);e.style.transform=`translate(${Mt(l,s.half,Math.max(s.half,ne.W-s.half))}px, ${Math.max(a,s.high)}px) translate(-50%, -50%)`}}var mn=(s,e=0,t=0,n)=>()=>{let i=Bf(typeof s=="function"?s():s),r=Math.min(ne.W,ne.H)/800;return{x:i.x+e*r,y:i.y+t*r,from:n}},B0=()=>ne.H<500&&!ne.isTall,rs=(s,e)=>ne.wait(e*mr[dt.language][s]),Ps=(s,e)=>{let t=dt.of(s);return[0,...[...t.matchAll(/[.?!:] /g)].map(i=>i.index+2)][e]/t.length},w2=(s,e)=>dt.of(s).indexOf(dt.of("cues")[e])/dt.of(s).length;async function No(s){await ne.during(.35,e=>U0=Jn(e));for(let e of Rh)e.box.remove(),Rh.delete(e);Object.assign(le,{ice:0,kept:0,isKept:!1,runners:0,pair:0,visit:0,ida:1,family:0}),Object.assign(ot,{hundred:0,coins:0,bread:0,pair:0,whole:1,bank:0,spray:0,two:0}),Object.assign(Ft,{at:gn.clone(),lean:Th.clone(),turn:0,size:1,isThere:!1}),pn.kept.value=pn.light.value=0,$n.is.value=$n.margin.value=0,Bt.isThere=Do=!1,Bt.open=It.size=Nn=Ph=Io.value=Lo.value=0,O0(0),s(),ne.during(.6,e=>U0=1-Jn(e))}var T2=134.05/78.63,_y=24+10/12,uy=s=>100/T2**(s/_y);async function A2(){xn="drawer",Bt.isThere=!0,Bt.open=1,Object.assign(ot,{hundred:100,two:1,years:0}),Object.assign(It,{size:1,up:1,isInHand:!1}),An("drawer",1/0),Ls.ready("drawer","same","idea"),my(0),en.updateProjectionMatrix(),en.updateMatrixWorld(),await ng(ne,{to:()=>Bf(rt(0,1.2,1.3),Math.min(ne.W,ne.H)*.1),hold:.7,seconds:1.2}),$e.mood("warm",{loud:.35,open:800,seconds:2});let s=0,e=mn(rt(0,.3,-6.3),0,ne.isTall?-78:-58),t=qt(()=>B0()?{x:ne.W*.135,y:ne.H*.3}:e(),()=>[String(2002+Math.floor(s)),dt.of("buys")(Math.round(uy(s)))],"year"),n=qt(mn(()=>vt(It.at.x,It.at.y+.1,It.at.z),ne.isTall?250:260,0),()=>[dt.of("hundred")],"money");await ne.wait(.5);let i=Ui("drawer",{rest:1});cy(),ne.during(1.9,l=>It.up=1-He(l)),await rs("drawer",Ps("drawer",1)-.15),vi(n),C0(),await ne.during(.9,l=>Bt.open=1-l),$e.mood("alone",{loud:.32,open:600,seconds:2.5});let r=0;await ne.during(4.6,l=>{s=_y*He(l),ot.years=s,ot.hundred=Math.round(uy(s)),100-ot.hundred>r+1&&I0((r=100-ot.hundred)>>1)}),await i,xn="same";let a=Ui("same",{rest:.8});await rs("same",Ps("same",1)-.12),An("notes",.8),C0(),await ne.during(1.1,l=>Bt.open=l);let o=qt(mn(()=>vt(It.at.x,It.at.y+.1,It.at.z),ne.isTall?0:270,ne.isTall?128:0),()=>[dt.of("still")],"money");await rs("same",Ps("same",2)-Ps("same",1)),An("drawer",.7),await a,vi(t,o)}async function E2(){await No(()=>{xn="idea",An("macro",1/0),Object.assign(It,{at:gn.clone(),size:.92,up:0,isInHand:!0}),Wt.fresh(),Wt.freeze(.02)}),Ls.ready("stepOne","stepTwo"),$e.mood("night",{loud:.3,open:900,seconds:2}),await ne.wait(.7);let s=Ui("idea",{rest:1.2});await ne.wait(.8),ry(),Ft.isThere=!0,pn.light.value=.8,await ne.during(2.2,t=>{Wt.freeze(Be(.02,1,He(t)**.8)),It.size=.92*(1-He((t-.35)/.6)),pn.light.value=.8*(1-He((t-.35)/.65))}),It.size=0,Wt.fresh();let e=qt(Ch,()=>[dt.of("saved")],"ice");await s,await ne.wait(.6),vi(e)}var Ch=()=>{if(B0()&&xn==="stepThree")return{x:ne.W*.15,y:ne.H*.46};let s=Bf(vt(gn.x,gn.y+.3,gn.z-1.05));return{x:s.x,y:Math.max(s.y-(xn==="stepThree"?40:28),ne.isTall?190:xn==="stepThree"?112:56)}};async function R2(){let s=10,e=10,t,n,i,r,a,o;await No(()=>{xn="stepOne",Bt.isThere=!0,Object.assign(ot,{coins:10,bread:10,bank:1}),Object.assign(cr,Q_),An("bank",1/0)}),Ls.steps(["s1","s2","s3"],1),$e.mood("open",{loud:.42,open:800,seconds:1.5}),t=qt(mn(rt(cr.x,ne.isTall?0:1,cr.z),ne.isTall?30:0,ne.isTall?44:-26),()=>[dt.of("bank")]),await ne.wait(.4);let l=Ui("stepOne",{rest:.5});await ne.wait(.4),ne.during(.8,u=>ot.spray=u),await ne.wait(.6),n=qt(mn(rt(-3.5,1.35,-2),ne.isTall?90:60,ne.isTall?-74:-24),()=>[dt.of("newMoney")],"ice"),await ne.wait(.8);for(let u=0;u<6;u++)E0(.24),await ne.during(.62,f=>ot.coins=10+u+f),s=11+u;await l,Ls.steps(["s1","s2","s3"],2),xn="stepTwo",vi(t,n),ne.during(.8,u=>ot.spray=1-u),An("goods",1.3),ne.during(1.2,u=>ot.bank=1-u),await ne.wait(.5);let c=B0();i=qt(c?mn(rt(ia(4)[0]-.5,.1,ia(4)[1]-.4),0,0,"right"):mn(rt(ia(1)[0]+.4,.2,ia(12)[1]),0,ne.isTall?-66:-46),()=>[dt.of("coins")(s)],"ice"),r=qt(c?mn(rt(wh(3)[0]+.55,.1,wh(4)[1]),0,0,"left"):mn(rt(wh(1)[0]+.44,.3,ia(12)[1]),0,ne.isTall?-66:-46),()=>[dt.of("loaves")(e)],"food");let h=Ui("stepTwo",{rest:1});await ne.wait(.7);for(let u=0;u<2;u++)R0(3+u),await ne.during(.6,f=>ot.bread=10+u+f),e=11+u;await rs("stepTwo",Math.max(0,Ps("stepTwo",1)-1.9/mr[dt.language].stepTwo-.12)),E0(.2),await ne.during(.7,u=>ot.pair=u),a=qt(mn(rt(Cs[0][0]-.55,.1,Cs[0][1]),0,0,"right"),()=>[dt.of("oneCoin")]);let d=1;o=qt(mn(rt(Cs[1][0]+.6,.15,Cs[1][1]),0,0,"left"),()=>[dt.of(d<.9?"lessLoaf":"aLoaf")],"food"),await ne.wait(1.1),I0(3),await ne.during(.9,u=>ot.whole=d=1-.25*He(u)),await h,await ne.wait(.4),vi(i,r,a,o)}async function C2(){let s;await No(()=>{xn="stepThree",Wt.fresh(),Ft.isThere=!0,le.pair=1,An("macro",1/0)}),Ls.steps(["s1","s2","s3"],3),Ls.ready("stepThree","goal","cost"),$e.mood("open",{loud:.36,open:800,seconds:2});let e=qt(Ch,()=>[dt.of("saved")],"ice");await ne.wait(.3);let t=Ui("stepThree",{rest:.4});Do=!0,Ph=.6;let n=mr[dt.language].stepThree*Ps("stepThree",1),i=(r,a)=>o=>{le.ice=Be(r,a,o),Wt.melt(N0(le.ice)),O0(1-Wt.left)};await ne.during(n*.4,i(0,1.2)),vi(e),s=qt(Ch,()=>[dt.of("years")(Math.floor(le.ice+.01)),dt.of("left")(Math.round(N0(Math.floor(le.ice+.01))*100))],"year"),await ne.during(n*.6+.4,i(1.2,3.4)),An("meet",.75),$e.mood("tense",{loud:.3,open:600,seconds:2.5}),await ne.during(8,i(3.4,35)),Do=!1,A0(.24,66),An("macro",.7),await t,await ne.wait(2.6),Ls.noSteps(),vi(s)}async function I2(){let s=0,e=[];await No(()=>{xn="goal",Bt.isThere=!0,ot.bank=1,Object.assign(cr,ey,ne.isTall?{x:-1.3,z:-1.5,yaw:2.2,reach:1.15,high:2}:{}),$n.is.value=1,$n.level.value=bh(-.6),An("post",1/0)}),$e.mood("open",{loud:.36,open:760,seconds:2}),ne.during(.5,r=>ot.spray=r);let t=(r,a,o)=>qt(mn(rt(.85,bh(r),-2.3),14,0,"left"),()=>[dt.of(a)],o);e.push(qt(mn(rt(0,3.15,-2.3),0,-34),()=>[dt.of("post")]));let n=Ui("goal",{rest:.8}),i=(r,a)=>{let o=s;return ne.during(a,l=>$n.level.value=bh(s=Be(o,r,He(l))))};s=-.6,await i(1,1.1),e.push(qt(mn(rt(cr.x,ne.isTall?0:1,cr.z),0,ne.isTall?46:-30),()=>[dt.of("ecb")])),await i(2.7,1.2),await i(2,1.2),$e.note("bowl",62,{loud:.24,wet:.9}),e.push(t(2,"aim","aim")),ne.until(()=>(xn==="goal"&&($n.level.value=bh(2+Math.sin(ne.time*1.3)*.06)),xn!=="goal")),await rs("goal",Math.max(0,Ps("goal",2)-3.4/mr[dt.language].goal)),e.push(t(0,"zero")),ne.during(1,r=>$n.margin.value=He(r)),$e.note("glass",74,{loud:.1,wet:.9}),e.push(t(1,"margin","aim")),await rs("goal",(1-Ps("goal",2))*.5),e.push(t(-1.05,"fall","ice")),await n,await ne.wait(.4),vi(...e)}async function P2(){await No(()=>{xn="cost",le.ice=35,Wt.fresh(),Wt.melt(N0(35)),Ft.isThere=!0,O0(1-Wt.left),Ph=.6,An("macro",1/0)}),Ls.ready("build","take","next"),$e.mood("alone",{loud:.3,open:560,seconds:2}),await ne.wait(.2);let s=Ui("cost",{rest:1.4}),e=qt(Ch,()=>[dt.of("saved"),dt.of("noInterest")],"ice");An("cost",1.1);let[t,n,i]=["house","children","old"].map(l=>w2("cost",l));ne.during(mr[dt.language].cost*t,l=>Io.value=.62*l),await rs("cost",t);let[r,a]=w0,o=[qt(mn(vt(r-.2,si(r,a)+1.7,a),0,-34),()=>[dt.of("house")])];$e.note("wood",50,{loud:.2}),ne.during(.6,l=>le.family=l),await rs("cost",n-t),o.push(qt(mn(vt(vh[0],gi(...vh),vh[1]),(ne.isTall,-10),34),()=>[dt.of("children")])),await rs("cost",i-n),o.push(qt(mn(vt(_h[0],gi(..._h),_h[1]),ne.isTall?40:70,ne.isTall?92:26),()=>[dt.of("old")])),await s,vi(e,...o)}async function L2(){await No(()=>{xn="build",Object.assign(le,{runners:1,isKept:!0}),An("fall",1/0),Wt.fresh(),Is.stone=Is.tree=0,Is.chord=""}),$e.hush(.08),await ne.wait(1.5),pn.kept.value=pn.light.value=1,Ft.isThere=!0,await ne.during(1.25,a=>{Ft.at.copy(gn).setY(gn.y+8.5*(1-a*a));let o=(1-a)*(rn?0:1.6);Ft.lean.set(Math.sin(o)+Th.x,Math.cos(o),Th.z).normalize(),Ft.turn=(1-a)*(rn?0:2.4)}),Ft.at.copy(gn),Ft.lean.copy(Th),Ft.turn=0,oy(),Eh=1,Ph=.8,ne.during(3,a=>pn.light.value=Be(1.15,.4,He(a))),An("macro",1.1),await ne.wait(.7),Ui("build",{rest:.5});let s=qt(Ch,()=>[dt.of("saved")],"money"),e;ne.during(1,a=>le.pair=a);let t=[[0,0],[2.4,0],[5,1.4],[9,7],[13,15],[17,24],[21,35]],n=(a,o)=>Ah!==Ih[a]&&An(a,o),i=!1,r=0;await ne.during(21,(a,o)=>{r=o,le.kept=v2(t,r),Io.value=1.05*He((le.kept-3)/13),Nn=He((r-17)/4),r>2.6&&(n("plant",.8),vi(s)),le.kept>=1&&(e??=qt(()=>({x:ne.W*(ne.isTall?.5:.33),y:ne.isTall?ne.H*.13:74}),()=>[dt.of("years")(Math.min(35,Math.floor(le.kept+.01))),dt.of("all")],"year")),r>7&&n("grow",.7),r>15&&n("spring",.6),r>18.6&&!i&&(i=!0,ly())}),le.kept=35,$e.mood("home",{loud:.7,open:1500,seconds:1}),await ne.wait(3.2),vi(e)}async function D2(){xn="home",ne.during(7,t=>le.visit=He(t)),$e.mood("home",{loud:.5,open:1100,seconds:3}),await Ui("take",{rest:1.2}),An("gift",.9),$e.mood("warm",{loud:.4,open:900,seconds:2});let s=Ui("next",{rest:1.2});await rs("next",Ps("next",1)),ne.during(1.1,t=>Lo.value=Jn(t)),await ne.wait(.9),$e.note("wood",57,{loud:.22,wet:.5});let e=qt(mn(vt(Po[0],gi(Po[0],Po[1])+.3,Po[1]),ne.isTall?0:150,ne.isTall?-90:0),()=>[dt.of("book")]);await s,vi(e),await ne.during(1,t=>pn.light.value=.4+t*1.6),ne.during(1.2,t=>pn.light.value=2*(1-t)),await dt.end({from:()=>Bf(vt(gn.x,gn.y+.25,gn.z),Math.min(ne.W,ne.H)*.12)}),xn="over"}document.fonts?.load?.("400 24px Fraunces").catch(()=>{});ne.start(cn);globalThis.film=Object.assign(ne,{async to(s,e=240){ne.isBlind=!0;let t=!1;for(let n=0;n<e&&!(t=!!s());n+=.05)await ne.run(.05,.05);return ne.isBlind=!1,t},words:dt,life:le,show:ot,notes:It,table:Bt,gauge:$n,house:Io,book:Lo,ice:Wt,coin:pn,world:Tt,lens:Ts,hand:mi,eye:nn,SHOTS:Ih,look:An,works:xi});Object.defineProperties(ne,{act:{get:()=>xn},line:{get:()=>document.getElementById("together-line").textContent}});await ne.wait(.05);await A2();await E2();await R2();await C2();await I2();await P2();await L2();await D2();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
