await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var Pn=matchMedia("(prefers-reduced-motion: reduce)").matches,Xt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),at=(i,e,t)=>i+(e-i)*t,Lt=i=>(i=Xt(i))*i*(3-2*i),Ei=i=>(i=Xt(i))*i*i*(i*(i*6-15)+10);var bu=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0);function Hg(){bu>=3||(location.replace(`#gently-${bu+1}`),location.reload())}function Qf({step:i=()=>{},draw:e=()=>{},resize:t=()=>{},highest:n=2,lowest:s=.6}){let r=Math.max(s,Math.min(devicePixelRatio||1,n)*.6**bu),o=[],a=!1,l,c=[],h=0,u,d={time:0,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){d.idle=0},during(_,b=()=>{}){return new Promise(M=>o.push({t:0,seconds:_,fn:b,done:M}))},wait:_=>d.during(_),until(_,b=1/0){return new Promise(M=>o.push({t:0,seconds:b,test:_,done:M}))},async run(_,b=1/30){for(let M=0;M<_;M+=b){x(b);for(let E=0;E<4;E++)await null}e(b)},sharpen(_=2){a=!0,r=_,f()},async start(_){f(),addEventListener("resize",f),addEventListener("webglcontextlost",Hg,{capture:!0});for(let b of["pointerdown","pointermove","keydown","wheel"])addEventListener(b,M=>(b!=="pointermove"||M.buttons||M.pointerType==="mouse")&&d.touched(),{capture:!0,passive:!0});_&&await p(_),requestAnimationFrame(m)}};function f(){d.W=innerWidth,d.H=innerHeight,d.isTall=innerWidth<innerHeight*.95,d.ratio=r,t({W:d.W,H:d.H,ratio:r})}async function p(_){let{render:b,debug:M}=_;M.checkShaderErrors=!1,_.render=(S,y)=>_.compile(S,y);try{e(0)}finally{_.render=b,_.setRenderTarget(null)}let E=performance.now()+6e3;for(;performance.now()<E&&!_.info.programs.every(S=>S.isReady());)await new Promise(S=>setTimeout(S,30))}function x(_){d.time+=_,d.idle+=_;let b=o;o=[];for(let M of b){if(M.t+=_,M.test){let E=!!M.test();E||M.t>=M.seconds?M.done(E):o.push(M);continue}M.fn(M.seconds>0?Xt(M.t/M.seconds):1,M.t),M.t>=M.seconds?M.done():o.push(M)}i(_,d.time)}function g(_){if(a||_>.4||(h+=_,c.push(_)<30&&(c.length<9||h<.8)))return;let b=c.sort((M,E)=>M-E)[c.length>>1];c=[],h=0,u&&b>u.usual*.9?(u.isAgain||r<=s?(r=u.ratio,a=!0):(u.isAgain=!0,r=Math.max(s,r*.65)),f()):b>.026&&r>s?(u={ratio:r,usual:b},r=Math.max(s,r*Xt(Math.sqrt(.018/b),.5,.85)),f()):u=void 0}function m(_){let b=l===void 0?0:(_-l)/1e3;l=_,b>0&&g(b);let M=Math.ceil(Math.min(.4,b)/.05)||1;for(let E=0;E<M;E++)x(Math.min(.4,b)/M);e(Math.min(.05,b)),requestAnimationFrame(m)}return d}var Ul=[62,69,71,66],Eu=[67,69,64,62],Tu=[38,45,50,52,54,57,59,62,64,66,69,71,74,76,78,81,83,86,88,90,93],Gg={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},Ti=i=>440*2**((i-69)/12),Vg=1.8,[Su,Wg]=[1.15,.72],Be,ea,tp,Fl,na,ia,vr,ta=!1,np=[],Ai={chord:"alone",loud:0,open:500},wu=new Map,Zt=(i,e)=>{let t=new GainNode(Be,{gain:i});return e&&t.connect(e),t};function Xg(i){let e=Float32Array.from({length:4097},(n,s)=>{let r=(s/2048-1)*2,o=Math.abs(r);return o<=.7?r:Math.sign(r)*(.7+.27*Math.tanh((o-.7)/.27))}),t=new WaveShaperNode(Be,{curve:e});return t.connect(i),Zt(.5,t)}function qg(){Be=new AudioContext({latencyHint:"interactive"}),ea=Zt(ta?0:1,Xg(Be.destination));let i=new DynamicsCompressorNode(Be,{threshold:-14,knee:12,ratio:6,attack:.004,release:.25});i.connect(ea),tp=Zt(Vg,i),Fl=Zt(Su,ea);let e=new DynamicsCompressorNode(Be,{threshold:-34,knee:20,ratio:3,attack:.02,release:.5});e.connect(Fl),na=Zt(1,e);let t=Math.floor(Be.sampleRate*4.6),n=Be.createBuffer(2,t,Be.sampleRate);vr=Be.createBuffer(1,Be.sampleRate*3,Be.sampleRate);let s=vr.getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1;for(let a of[0,1]){let l=n.getChannelData(a),c=0;for(let h=0;h<t;h++){let u=h/Be.sampleRate;u<.018||(c+=(Math.random()*2-1-c)*(.12+.55*Math.exp(-u*1.5)),l[h]=c*Math.exp(-u*1.35)*(1-h/t))}}let r=new ConvolverNode(Be,{buffer:n});ia=Zt(1,r),r.connect(Zt(.9,e));for(let a=0;a<7;a++){let l=Zt(0,na);l.connect(Zt(.6,ia));let c=new BiquadFilterNode(Be,{type:"lowpass",frequency:500,Q:.3});c.connect(l);let h=[-6,5].map((u,d)=>{let f=new OscillatorNode(Be,{type:d?"triangle":"sawtooth",frequency:110,detune:u});return f.connect(Zt(d?.9:.42,c)),f.start(),f});np.push({loud:l,filter:c,tones:h})}let o=new AudioBufferSourceNode(Be,{buffer:vr,loop:!0});o.connect(new BiquadFilterNode(Be,{type:"lowpass",frequency:650,Q:.2})).connect(Zt(.14,ea)),o.start(),Nl(.05)}function Nl(i){if(!Be)return;let e=Array.isArray(Ai.chord)?Ai.chord:Gg[Ai.chord];np.forEach((t,n)=>{let s=e[n];if(t.loud.gain.setTargetAtTime(s===void 0?0:Ai.loud*.055/(1+n*.28),Be.currentTime,i),t.filter.frequency.setTargetAtTime(Ai.open,Be.currentTime,i),s!==void 0)for(let r of t.tones)r.frequency.setTargetAtTime(Ti(s),Be.currentTime,.35)})}function Yg(i,e){let t=`${i}:${e}`;if(wu.has(t))return wu.get(t);let n=Be.sampleRate,s=Math.round(n/Ti(i)),r=Be.createBuffer(1,n*3,n),o=r.getChannelData(0),a=0;for(let l=0;l<s;l++)o[l]=a+=(Math.random()*2-1-a)*(1-e);for(let l=s;l<o.length;l++)o[l]=(o[l-s]*.5+o[l-s+1>=0?l-s+1:0]*.5)*.9965;return wu.set(t,r),r}var ep={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},Zg={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},$g={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function Qo(i,e,t,n){let s=Zt(e),r=new StereoPannerNode(Be,{pan:Math.max(-1,Math.min(1,t))});return s.connect(r),r.connect(na),r.connect(Zt(n,ia)),s}var gt={wake(){Be||qg(),Be.state!=="running"&&!document.hidden&&Be.resume()},get isAwake(){return!!Be&&Be.state==="running"},get inside(){return Be?{audio:Be,out:tp,dry:na,hall:ia,noise:vr,gain:Zt}:void 0},toggle(){return ta=!ta,ea?.gain.setTargetAtTime(ta?0:1,Be.currentTime,.08),!ta},mood(i,{loud:e=.5,open:t=700,seconds:n=1.6}={}){Ai={chord:i,loud:e,open:t},Nl(n)},duck(i=0){if(!Fl)return;let{gain:e}=Fl;e.cancelAndHoldAtTime?.(Be.currentTime)??e.cancelScheduledValues(Be.currentTime),i>0&&e.setTargetAtTime(Su*Wg,Be.currentTime,.3),e.setTargetAtTime(Su,Be.currentTime+Math.max(0,i-.3),.9)},hush(i=.25){Ai={...Ai,loud:Ai.loud*.45},Nl(i)},rest(){Ai={...Ai,loud:Ai.loud*.35},Nl(2.5)},note(i,e,{loud:t=.3,pan:n=0,late:s=0,long:r=1.2,wet:o=.5,mouth:a="ah"}={}){if(!Be||Be.state!=="running")return;let l=Be.currentTime+s;if(i in ep){let{partials:c,attack:h}=ep[i],u=Qo(l,t,n,o);for(let[d,f,p]of c){let x=Ti(e)*d;if(x>15e3)continue;let g=new OscillatorNode(Be,{frequency:x}),m=Zt(0,u),_=p*Math.min(1.4,(440/Ti(e))**.35);m.gain.setValueAtTime(0,l),m.gain.linearRampToValueAtTime(f,l+h),m.gain.exponentialRampToValueAtTime(1e-4,l+h+_),g.connect(m),g.start(l),g.stop(l+h+_+.05)}}else if(i==="pluck"||i==="paper"){let c=Qo(l,t*1.5,n,o),h=new AudioBufferSourceNode(Be,{buffer:Yg(e,i==="paper"?.82:.45)});h.connect(c),h.start(l)}else{let c=i==="voice",{waves:h,cut:u,attack:d,shake:f,air:p}=c?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:Zg[i],x=Qo(l,t*(c?1.4:1),n,o),g=Zt(0);g.gain.setValueAtTime(0,l),g.gain.linearRampToValueAtTime(1,l+d),g.gain.setValueAtTime(1,l+Math.max(d,r-.1)),g.gain.setTargetAtTime(0,l+Math.max(d,r-.1),.18);let m=new BiquadFilterNode(Be,{type:"lowpass",frequency:u,Q:.4});if(c)for(let[b,M,E]of $g[a])m.connect(new BiquadFilterNode(Be,{type:"bandpass",frequency:b,Q:E})).connect(Zt(M,g));else m.connect(g);g.connect(x);let _=l+r+1.4;for(let[b,M,E]of h){let S=new OscillatorNode(Be,{type:b,frequency:Ti(e)*M});if(S.connect(Zt(E,m)),f){let y=new OscillatorNode(Be,{frequency:f}),T=Zt(0,S.detune);T.gain.setValueAtTime(0,l),T.gain.linearRampToValueAtTime(c?22:12,l+Math.min(.7,r)),y.connect(T),y.start(l),y.stop(_)}S.start(l),S.stop(_)}if(p){let b=new AudioBufferSourceNode(Be,{buffer:vr,loop:!0});b.connect(new BiquadFilterNode(Be,{type:"bandpass",frequency:Ti(e)*2,Q:4})).connect(Zt(p,g)),b.start(l),b.stop(_)}}},theme(i,{beat:e=.62,loud:t=.34,answer:n=!0,up:s=0,late:r=0,pan:o=0,wet:a=.7}={}){let l=n?[...Ul,...Eu]:Ul,c=l.map((h,u)=>u*e+(u>=4?e*.5:0));return l.forEach((h,u)=>gt.note(i,h+s,{loud:t,pan:o,wet:a,late:r+c[u],long:u%4===3?e*2.2:e*1.05})),r+c.at(-1)+e*2.5},air({from:i=800,to:e=i,seconds:t=.5,loud:n=.2,pan:s=0,late:r=0,q:o=.8,attack:a=.02,type:l="bandpass",wet:c=.35}={}){if(!Be||Be.state!=="running")return;let h=Be.currentTime+r,u=Zt(0,Qo(h,1,s,c));u.gain.setValueAtTime(1e-4,h),u.gain.exponentialRampToValueAtTime(n,h+a),u.gain.exponentialRampToValueAtTime(1e-4,h+a+t);let d=new BiquadFilterNode(Be,{type:l,frequency:i,Q:o});d.frequency.setValueAtTime(i,h),d.frequency.exponentialRampToValueAtTime(e,h+a+t);let f=new AudioBufferSourceNode(Be,{buffer:vr,loop:!0});f.connect(d).connect(u),f.start(h,Math.random()*2),f.stop(h+a+t+.1)},thump({note:i=38,loud:e=.8,seconds:t=1.4,late:n=0}={}){if(!Be||Be.state!=="running")return;let s=Be.currentTime+n,r=Zt(0,Qo(s,Pn?e*.5:e,0,.3)),o=new OscillatorNode(Be,{frequency:Ti(i)*2.4});o.frequency.setValueAtTime(Ti(i)*2.4,s),o.frequency.exponentialRampToValueAtTime(Ti(i),s+.09),r.gain.setValueAtTime(1,s),r.gain.exponentialRampToValueAtTime(1e-4,s+t),o.connect(r),o.start(s),o.stop(s+t)},bed({frequency:i=500,loud:e=0,q:t=.5,type:n="lowpass",breath:s=0,wet:r=.15,pan:o=0}={}){let a={frequency:i,loud:e,pan:o},l,c=()=>{if(l||!Be)return;let h=new StereoPannerNode(Be,{pan:o});h.connect(na),h.connect(Zt(r,ia));let u=Zt(0,h),d=new BiquadFilterNode(Be,{type:n,frequency:i,Q:t}),f=new AudioBufferSourceNode(Be,{buffer:vr,loop:!0});if(f.connect(d).connect(u),f.start(0,Math.random()*2),s){let p=new OscillatorNode(Be,{frequency:s}),x=Zt(1,h);u.disconnect(),u.connect(x),p.connect(Zt(.45,x.gain)),p.start()}l={level:u,filter:d,side:h}};return{set(h,u=.15){a={...a,...h},c(),l&&(l.level.gain.setTargetAtTime(a.loud,Be.currentTime,u),l.filter.frequency.setTargetAtTime(a.frequency,Be.currentTime,u),l.side.pan.setTargetAtTime(a.pan,Be.currentTime,u))}}}};for(let i of["pointerdown","pointerup","keydown"])addEventListener(i,()=>gt.wake(),{capture:!0});gt.wake();document.addEventListener("visibilitychange",()=>Be&&void(document.hidden?Be.suspend():Be.resume()));var sa=Object.assign(document.createElement("div"),{id:"together-night"}),Ol=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append(sa,Ol);var ts=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),Au=document.querySelector("#together-wait");function Jg(){let i=Au;Au=null,i&&(i.style.opacity=0,setTimeout(()=>i.remove(),500))}var ws={...ts(),light:0,turn:0};function Ys(i){ws={...ws,...i},Ol.style.transform=`translate(${ws.x}px, ${ws.y}px) rotate(${ws.turn}rad) scale(${Math.max(1e-4,ws.size/86)})`,Ol.style.opacity=ws.light,Ol.style.visibility=ws.light>.003?"visible":"hidden",Au&&ws.light>.97&&Jg()}Ys({});var ip=(i,e,t,n)=>{let s=Math.sin(t*Math.PI)*n;return{x:at(i.x,e.x,t)+s*(e.y-i.y)*.35,y:at(i.y,e.y,t)-s*Math.abs(e.x-i.x)*.35,size:i.size*(e.size/i.size)**t}};async function sp(i,{to:e=ts,hold:t=1,seconds:n=1.7,bend:s=.6,stays:r=!1}={}){performance.now()>3500&&(t*=.3);let o=()=>typeof e=="function"?e():e;await i.during(.5,a=>Ys({...ts(),light:a,turn:0,size:ts().size*at(.86,1,Ei(a))})),await i.during(t,a=>Ys({...ts(),light:1,size:ts().size*(1+Math.sin(a*Math.PI)*(Pn?0:.05))})),await i.during(Pn?.9:n,a=>{let l=Ei(a);Ys({...ip(ts(),o(),Pn?a<.5?0:1:l,s),light:Pn?Math.abs(a*2-1):1,turn:Pn?0:l*Math.PI*.5}),sa.style.opacity=1-Ei(Xt((a-.25)/.75))}),sa.style.opacity=0,r||await i.during(.5,a=>Ys({...o(),light:1-a}))}async function rp(i,{from:e=ts,seconds:t=2.2,bend:n=-.5}={}){let s=typeof e=="function"?e():e;await i.during(.6,r=>Ys({...s,light:Ei(r),turn:0})),await i.during(Pn?1:t,r=>{let o=Ei(r);Ys({...ip(s,ts(),Pn?r<.5?0:1:o,n),light:Pn?Math.abs(r*2-1):1,turn:Pn?0:o*Math.PI*.5}),sa.style.opacity=Ei(Xt(r/.8))}),Ys({...ts(),light:1,turn:0}),sa.style.opacity=1}function op(i,e,t,n){let s=new Map,r,o=0,a=(u,d)=>{let f=`voice/${u}/${d}.mp3`;return s.has(f)||s.set(f,(async()=>{let p=await fetch(f);if(!p.ok)throw new Error(`${f} is missing`);return new OfflineAudioContext(1,1,48e3).decodeAudioData(await p.arrayBuffer())})().catch(p=>console.warn(p.message))),s.get(f)},l=()=>{r?.stop(),r=void 0};async function c(u){let d=++o;l();let f=await a(t.language,u);if(d!==o||!f||!e.isAwake)return;let{audio:p,out:x,gain:g}=e.inside;r=new AudioBufferSourceNode(p,{buffer:f}),r.connect(g(.55,x)),r.start(),e.duck(f.duration)}let h=Object.assign(document.createElement("ol"),{id:"together-steps",hidden:!0});return document.body.append(h),document.getElementById("together-line").classList.add("told"),{ready:(...u)=>u.forEach(d=>{a(t.language,d)}),async tell(u,{at:d,rest:f=.25,fill:p,isShown:x=!0}={}){let g=n[t.language]?.[u];if(!g)throw new Error(`Nobody has spoken the line ${u}`);c(u),await(x?t.say(u,{seconds:g+f,at:d,fill:p}):i.wait(g+f))},steps(u,d){h.hidden=!1,h.replaceChildren(...u.map((f,p)=>{let x=Object.assign(document.createElement("li"),{textContent:t.of(f)});return p+1===d?x.setAttribute("aria-current","step"):p+1<d&&(x.className="done"),x})),requestAnimationFrame(()=>h.classList.add("shown"))},noSteps(){h.classList.remove("shown")},stop(){o++,l(),e.duck()}}}var ap={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",tap:"Tap for sound",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",tap:"Tippen f\xFCr Ton",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},Mr=(i,e,t={})=>Object.assign(document.createElement(i),{id:e,...t});function lp(i,e,t,n=()=>{}){let s=Mr("p","together-line");s.setAttribute("aria-live","polite");let r=Mr("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(s,r);let o="en",a={...ap.en,...t.en},l,c=0,h=!0,u=()=>{r.setAttribute("aria-label",h?a.soundOff:a.soundOn),r.setAttribute("aria-pressed",String(h))},d=setInterval(()=>{!e.isAwake&&h&&!document.hidden?r.dataset.tap=a.tap:delete r.dataset.tap,e.isAwake&&clearInterval(d)},1500);r.onclick=()=>{if(r.dataset.tap)return void delete r.dataset.tap;e.wake(),h=e.toggle(),u()};function f(x){let[g]=x.map(m=>m.slice(0,2).toLowerCase()).filter(m=>t[m]);o=g??"en",a={...ap[o],...t[o]},document.documentElement.lang=o,document.title=a.title??"",l&&(s.textContent=typeof a[l]=="function"?a[l](p.fill):a[l]),u(),n(o,a)}let p={fill:{},get language(){return o},of:x=>a[x],async say(x,{seconds:g,at:m="low",fill:_={}}={}){let b=++c;if(s.classList.contains("shown")&&(s.classList.remove("shown"),await i.wait(.7),b!==c))return;if(!(x in a))throw new Error(`No line is called ${x}`);l=x,p.fill=_;let M=typeof a[x]=="function"?a[x](_):a[x];s.dataset.at=m,s.textContent=M,s.classList.add("shown");let E=g??Math.max(3.2,1.6+M.length*.062);E!==1/0&&(await i.wait(E),b===c&&(s.classList.remove("shown"),await i.wait(.6)))},hush(){c++,s.classList.remove("shown")},async end({from:x,again:g=()=>location.reload()}={}){p.hush(),e.rest?.(),await rp(i,{from:x});let m=Mr("div","together-end"),_=Mr("button","together-ask",{type:"button",textContent:a.truth}),b=Mr("button","together-again",{type:"button",textContent:a.again,hidden:!0}),M=Mr("dialog","together-truth"),E=Mr("button","together-back",{type:"button",textContent:a.back}),S=Object.assign(document.createElement("h2"),{textContent:a.truth,tabIndex:-1});M.append(S,...a.truth_.map(T=>Object.assign(document.createElement("p"),{textContent:T})),E),M.setAttribute("aria-label",a.truth),m.append(_,b),document.body.append(m,M),requestAnimationFrame(()=>m.classList.add("shown"));let y=!0;_.onclick=()=>{y=!1,M.showModal(),S.focus({preventScroll:!0}),M.scrollTop=0},E.onclick=()=>M.close(),M.oncancel=T=>T.stopPropagation(),M.addEventListener("keydown",T=>T.key==="Escape"&&(T.preventDefault(),M.close())),M.onclose=()=>y=!0,b.onclick=g,await i.wait(6.5),await i.until(()=>y),p.isOver=!0,globalThis.ascent?.finished().catch(T=>console.warn(T.message)),b.hidden=!1}};for(let x of Object.values(t))x.truth_??=x.truth,delete x.truth;return globalThis.ascent?ascent.onLanguages(f):f(navigator.languages),p}var Qp=0,xd=1,e0=2;var nl=1,t0=2,Lo=3,sr=0,Nn=1,gn=2,Nr=0,Po=1,Yi=2,_d=3,il=4,n0=5;var Ur=100,i0=101,s0=102,r0=103,o0=104,a0=200,l0=201,c0=202,h0=203,yd=204,vd=205,u0=206,d0=207,f0=208,p0=209,m0=210,g0=211,x0=212,_0=213,y0=214,vc=0,Mc=1,bc=2,uo=3,wc=4,Sc=5,Ec=6,Tc=7,Kc=0,v0=1,M0=2,Li=0,Md=1,bd=2,wd=3,Sd=4,Ed=5,Td=6,Ad=7,sd="attached",b0="detached",Rd=300,Ns=301,rr=302,sl=303,rl=304,js=1e3,ss=1001,Ac=1002,rn=1003,jc=1004;var Cd=1005;var un=1006,w0=1007;var Us=1008;var li=1009,Id=1010,Ld=1011,Do=1012,Qc=1013,Zi=1014,Un=1015,ci=1016,eh=1017,th=1018,Fr=1020,Pd=35902,Dd=35899,Nd=1021,Ud=1022,yi=1023,os=1026,us=1027,nh=1028,ih=1029,or=1030,sh=1031;var rh=1033,ol=33776,al=33777,ll=33778,cl=33779,oh=35840,ah=35841,lh=35842,ch=35843,hh=36196,uh=37492,dh=37496,fh=37488,ph=37489,hl=37490,mh=37491,gh=37808,xh=37809,_h=37810,yh=37811,vh=37812,Mh=37813,bh=37814,wh=37815,Sh=37816,Eh=37817,Th=37818,Ah=37819,Rh=37820,Ch=37821,Ih=36492,Lh=36494,Ph=36495,Dh=36283,Nh=36284,ul=36285,Uh=36286;var ya=2300,Rc=2301,_c=2302,rd=2303,od=2400,ad=2401,ld=2402;var S0=3200;var dl=0,E0=1,Fs="",Jn="srgb",Rr="srgb-linear",va="linear",kt="srgb";var yc=7680;var T0=519,A0=512,R0=513,C0=514,Fd=515,I0=516,L0=517,Od=518,Bd=519,zd=35044,vi=35048;var kd="300 es",Ci=2e3,fo=2001;function Kg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var jg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jg.Float16Array=Float16Array);function Qg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function P0(){let i=Ma("canvas");return i.style.display="block",i}var cp={},po=null;function ba(...i){let e="THREE."+i.shift();po?po("log",e,...i):console.log(e,...i)}function D0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=D0(i);let e="THREE."+i.shift();if(po)po("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=D0(i);let e="THREE."+i.shift();if(po)po("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function rs(...i){let e=i.join(" ");e in cp||(cp[e]=!0,nt(...i))}function N0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var U0={[vc]:vc,[bc]:Ec,[wc]:wc,[uo]:Sc,[Mc]:Mc,[Ec]:bc,[Tc]:Tc,[Sc]:uo},as=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ru=Math.PI/180,Cc=180/Math.PI;function Os(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function xt(i,e,t){return Math.max(e,Math.min(t,i))}function ex(i,e){return(i%e+e)%e}function Cu(i,e,t){return(1-t)*i+t*e}function Fh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function F0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function O0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var fe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);m=Math.sin(m*_)/b,a=Math.sin(a*_)/b,l=l*m+d*a,c=c*m+f*a,h=h*m+p*a,u=u*m+x*a}else{l=l*m+d*a,c=c*m+f*a,h=h*m+p*a,u=u*m+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Iu.copy(this).projectOnVector(e),this.sub(Iu)}reflect(e){return this.sub(Iu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Iu=new G,hp=new mt,lt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],_=s[1],b=s[4],M=s[7],E=s[2],S=s[5],y=s[8];return r[0]=o*x+a*_+l*E,r[3]=o*g+a*b+l*S,r[6]=o*m+a*M+l*y,r[1]=c*x+h*_+u*E,r[4]=c*g+h*b+u*S,r[7]=c*m+h*M+u*y,r[2]=d*x+f*_+p*E,r[5]=d*g+f*b+p*S,r[8]=d*m+f*M+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return rs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lu.makeScale(e,t)),this}rotate(e){return rs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lu.makeRotation(-e)),this}translate(e,t){return rs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Lu=new lt,up=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dp=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tx(){let i={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===kt&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===kt&&(s.r=ho(s.r),s.g=ho(s.g),s.b=ho(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fs?va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rr]:{primaries:e,whitePoint:n,transfer:va,toXYZ:up,fromXYZ:dp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:up,fromXYZ:dp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),i}var At=tx();function Cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ho(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qr,Ic=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qr===void 0&&(qr=Ma("canvas")),qr.width=e.width,qr.height=e.height;let s=qr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ma("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Cs(t[n]/255)*255):t[n]=Cs(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},nx=0,mo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=Os(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Pu(s[o].image)):r.push(Pu(s[o]))}else r=Pu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Pu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ic.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var ix=0,Du=new G,Kn=class i extends as{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ss,s=ss,r=un,o=Us,a=yi,l=li,c=i.DEFAULT_ANISOTROPY,h=Fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=Os(),this.name="",this.source=new mo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Du).x}get height(){return this.source.getSize(Du).y}get depth(){return this.source.getSize(Du).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case js:e.x=e.x-Math.floor(e.x);break;case ss:e.x=e.x<0?0:1;break;case Ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case js:e.y=e.y-Math.floor(e.y);break;case ss:e.y=e.y<0?0:1;break;case Ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=Rd;Kn.DEFAULT_ANISOTROPY=1;var vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=xt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(f+1)/2,E=(m+1)/2,S=(h+d)/4,y=(u+x)/4,T=(p+g)/4;return b>M&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=y/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=T/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=y/r,s=T/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lc=class extends as{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Kn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new mo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Lc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wa=class extends Kn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sa=class extends Kn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ke=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,p,x,g)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Yr.setFromMatrixColumn(e,0).length(),r=1/Yr.setFromMatrixColumn(e,1).length(),o=1/Yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sx,e,rx)}lookAt(e,t,n){let s=this.elements;return mi.subVectors(e,t),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Zs.crossVectors(n,mi),Zs.lengthSq()===0&&(Math.abs(n.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Zs.crossVectors(n,mi)),Zs.normalize(),Bl.crossVectors(mi,Zs),s[0]=Zs.x,s[4]=Bl.x,s[8]=mi.x,s[1]=Zs.y,s[5]=Bl.y,s[9]=mi.y,s[2]=Zs.z,s[6]=Bl.z,s[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],b=n[7],M=n[11],E=n[15],S=s[0],y=s[4],T=s[8],L=s[12],I=s[1],F=s[5],N=s[9],U=s[13],P=s[2],C=s[6],X=s[10],k=s[14],z=s[3],W=s[7],$=s[11],ce=s[15];return r[0]=o*S+a*I+l*P+c*z,r[4]=o*y+a*F+l*C+c*W,r[8]=o*T+a*N+l*X+c*$,r[12]=o*L+a*U+l*k+c*ce,r[1]=h*S+u*I+d*P+f*z,r[5]=h*y+u*F+d*C+f*W,r[9]=h*T+u*N+d*X+f*$,r[13]=h*L+u*U+d*k+f*ce,r[2]=p*S+x*I+g*P+m*z,r[6]=p*y+x*F+g*C+m*W,r[10]=p*T+x*N+g*X+m*$,r[14]=p*L+x*U+g*k+m*ce,r[3]=_*S+b*I+M*P+E*z,r[7]=_*y+b*F+M*C+E*W,r[11]=_*T+b*N+M*X+E*$,r[15]=_*L+b*U+M*k+E*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],_=l*f-c*d,b=a*f-c*u,M=a*d-l*u,E=o*f-c*h,S=o*d-l*h,y=o*u-a*h;return t*(x*_-g*b+m*M)-n*(p*_-g*E+m*S)+s*(p*b-x*E+m*y)-r*(p*M-x*S+g*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=t*a-n*o,b=t*l-s*o,M=t*c-r*o,E=n*l-s*a,S=n*c-r*a,y=s*c-r*l,T=h*x-u*p,L=h*g-d*p,I=h*m-f*p,F=u*g-d*x,N=u*m-f*x,U=d*m-f*g,P=_*U-b*N+M*F+E*I-S*L+y*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/P;return e[0]=(a*U-l*N+c*F)*C,e[1]=(s*N-n*U-r*F)*C,e[2]=(x*y-g*S+m*E)*C,e[3]=(d*S-u*y-f*E)*C,e[4]=(l*I-o*U-c*L)*C,e[5]=(t*U-s*I+r*L)*C,e[6]=(g*M-p*y-m*b)*C,e[7]=(h*y-d*M+f*b)*C,e[8]=(o*N-a*I+c*T)*C,e[9]=(n*I-t*N-r*T)*C,e[10]=(p*S-x*M+m*_)*C,e[11]=(u*M-h*S-f*_)*C,e[12]=(a*L-o*F-l*T)*C,e[13]=(t*F-n*L+s*T)*C,e[14]=(x*b-p*E-g*_)*C,e[15]=(h*E-u*b+d*_)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,x=o*h,g=o*u,m=a*u,_=l*c,b=l*h,M=l*u,E=n.x,S=n.y,y=n.z;return s[0]=(1-(x+m))*E,s[1]=(f+M)*E,s[2]=(p-b)*E,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(d+m))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(p+b)*y,s[9]=(g-_)*y,s[10]=(1-(d+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Yr.set(s[0],s[1],s[2]).length(),a=Yr.set(s[4],s[5],s[6]).length(),l=Yr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),zi.copy(this);let c=1/o,h=1/a,u=1/l;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=h,zi.elements[5]*=h,zi.elements[6]*=h,zi.elements[8]*=u,zi.elements[9]*=u,zi.elements[10]*=u,t.setFromRotationMatrix(zi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Ci,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Ci)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===fo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ci,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Ci)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===fo)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Yr=new G,zi=new ke,sx=new G(0,0,0),rx=new G(1,1,1),Zs=new G,Bl=new G,mi=new G,fp=new ke,pp=new mt,Dn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pp.setFromEuler(this),this.setFromQuaternion(pp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var Ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ox=0,mp=new G,Zr=new mt,Ss=new ke,zl=new G,ra=new G,ax=new G,lx=new mt,gp=new G(1,0,0),xp=new G(0,1,0),_p=new G(0,0,1),yp={type:"added"},cx={type:"removed"},$r={type:"childadded",child:null},Nu={type:"childremoved",child:null},Uu=!0,Fu=!0,En=class i extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Dn,n=new mt,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new lt}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=Uu,this.matrixWorldAutoUpdate=Fu,this.matrixWorldNeedsUpdate=!1,this.layers=new Ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(gp,e)}rotateY(e){return this.rotateOnAxis(xp,e)}rotateZ(e){return this.rotateOnAxis(_p,e)}translateOnAxis(e,t){return mp.copy(e).applyQuaternion(this.quaternion),this.position.add(mp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gp,e)}translateY(e){return this.translateOnAxis(xp,e)}translateZ(e){return this.translateOnAxis(_p,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zl.copy(e):zl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(ra,zl,this.up):Ss.lookAt(zl,ra,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),Zr.setFromRotationMatrix(Ss),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yp),$r.child=e,this.dispatchEvent($r),$r.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cx),Nu.child=e,this.dispatchEvent(Nu),Nu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yp),$r.child=e,this.dispatchEvent($r),$r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,ax),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,lx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){rs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){rs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fu=e}};En.DEFAULT_UP=new G(0,1,0);var $t=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},hx={type:"move"},go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},B0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},br={h:0,s:0,l:0};function Ou(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=ex(e,1),t=xt(t,0,1),n=xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ou(o,r,e+1/3),this.g=Ou(o,r,e),this.b=Ou(o,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=Jn){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jn){let n=B0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}copyLinearToSRGB(e){return this.r=ho(e.r),this.g=ho(e.g),this.b=ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return At.workingToColorSpace(kn.copy(this),e),Math.round(xt(kn.r*255,0,255))*65536+Math.round(xt(kn.g*255,0,255))*256+Math.round(xt(kn.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(kn.copy(this),t);let n=kn.r,s=kn.g,r=kn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=Jn){At.workingToColorSpace(kn.copy(this),e);let t=kn.r,n=kn.g,s=kn.b;return e!==Jn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(br),ki.s===0&&(ki.h=br.h),br.s===0&&(br.h=ki.h);let n=Cu(ki.h,br.h,t),s=Cu(ki.s,br.s,t),r=Cu(ki.l,br.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new Ye;Ye.NAMES=B0;var Ta=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var xo=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hi=new G,Es=new G,Bu=new G,Ts=new G,Jr=new G,Kr=new G,vp=new G,zu=new G,ku=new G,Hu=new G,Gu=new vt,Vu=new vt,Wu=new vt,_o=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hi.subVectors(e,t),s.cross(Hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hi.subVectors(s,t),Es.subVectors(n,t),Bu.subVectors(e,t);let o=Hi.dot(Hi),a=Hi.dot(Es),l=Hi.dot(Bu),c=Es.dot(Es),h=Es.dot(Bu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ts.x),l.addScaledVector(o,Ts.y),l.addScaledVector(a,Ts.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Gu.setScalar(0),Vu.setScalar(0),Wu.setScalar(0),Gu.fromBufferAttribute(e,t),Vu.fromBufferAttribute(e,n),Wu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Gu,r.x),o.addScaledVector(Vu,r.y),o.addScaledVector(Wu,r.z),o}static isFrontFacing(e,t,n,s){return Hi.subVectors(n,t),Es.subVectors(e,t),Hi.cross(Es).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Hi.cross(Es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Jr.subVectors(s,n),Kr.subVectors(r,n),zu.subVectors(e,n);let l=Jr.dot(zu),c=Kr.dot(zu);if(l<=0&&c<=0)return t.copy(n);ku.subVectors(e,s);let h=Jr.dot(ku),u=Kr.dot(ku);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Jr,o);Hu.subVectors(e,r);let f=Jr.dot(Hu),p=Kr.dot(Hu);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Kr,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return vp.subVectors(r,s),a=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(vp,a);let m=1/(g+x+d);return o=x*m,a=d*m,t.copy(n).addScaledVector(Jr,o).addScaledVector(Kr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wi=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gi):Gi.fromBufferAttribute(r,o),Gi.applyMatrix4(e.matrixWorld),this.expandByPoint(Gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kl.copy(n.boundingBox)),kl.applyMatrix4(e.matrixWorld),this.union(kl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Gi),Gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(oa),Hl.subVectors(this.max,oa),jr.subVectors(e.a,oa),Qr.subVectors(e.b,oa),eo.subVectors(e.c,oa),!Xu(ux,jr,Qr,eo,Hl)))return!1;$s.subVectors(Qr,jr),Js.subVectors(eo,Qr),wr.subVectors(jr,eo);let t=[0,-$s.z,$s.y,0,-Js.z,Js.y,0,-wr.z,wr.y,$s.z,0,-$s.x,Js.z,0,-Js.x,wr.z,0,-wr.x,-$s.y,$s.x,0,-Js.y,Js.x,0,-wr.y,wr.x,0];return Xu(t,jr,Qr,eo,Hl)?(Gl.crossVectors($s,Js),t=[Gl.x,Gl.y,Gl.z],Xu(t,jr,Qr,eo,Hl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(As),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},As=[new G,new G,new G,new G,new G,new G,new G,new G],Gi=new G,kl=new Wi,jr=new G,Qr=new G,eo=new G,$s=new G,Js=new G,wr=new G,oa=new G,Hl=new G,Gl=new G,Sr=new G,ux=[1,0,0,0,1,0,0,0,1];function Xu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Sr.fromArray(i,r);let a=s.x*Math.abs(Sr.x)+s.y*Math.abs(Sr.y)+s.z*Math.abs(Sr.z),l=e.dot(Sr),c=t.dot(Sr),h=n.dot(Sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Mn=new G,Vl=new fe,dx=0,Jt=class extends as{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zd,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=e!==void 0?Oh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vl.fromBufferAttribute(this,t),Vl.applyMatrix3(e),this.setXY(t,Vl.x,Vl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix3(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):F0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):O0(e,this.array)}};var Aa=class extends Jt{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var yo=class extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vo=class extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ze=class extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},fx=new Wi,aa=new G,qu=new G,Xi=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):fx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);let t=aa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(aa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(qu)),this.expandByPoint(aa.copy(e.center).sub(qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},px=0,Ri=new ke,Yu=new En,to=new G,gi=new Wi,la=new Wi,ns=new G,Wl=new G,Xl=new G,Rt=class i extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=Os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kg(e)?vo:yo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,n){return Ri.makeTranslation(e,t,n),this.applyMatrix4(Ri),this}scale(e,t,n){return Ri.makeScale(e,t,n),this.applyMatrix4(Ri),this}lookAt(e){return Yu.lookAt(e),Yu.updateMatrix(),this.applyMatrix4(Yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ze(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];gi.setFromBufferAttribute(r),this.morphTargetsRelative?(Wl.addVectors(this.boundingBox.min,gi.min),Xl.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Wl),this.boundingBox.expandByPoint(Xl)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];la.setFromBufferAttribute(a),this.morphTargetsRelative?(Wl.addVectors(gi.min,la.min),Xl.addVectors(gi.max,la.max),gi.expandByPoint(Wl),gi.expandByPoint(Xl)):(gi.expandByPoint(la.min),gi.expandByPoint(la.max))}gi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ns.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ns));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ns.fromBufferAttribute(a,c),l&&(to.fromBufferAttribute(e,c),ns.add(to)),s=Math.max(s,n.distanceToSquared(ns))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new G,l[L]=new G;let h=new G,u=new G,d=new G,f=new fe,p=new fe,x=new fe,g=new G,m=new G;function _(L,I,F){c[L]=c[I]=c[F]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,F),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,I),x.fromBufferAttribute(r,F),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(N),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(N),a[L].add(g),a[I].add(g),a[F].add(g),l[L].add(m),l[I].add(m),l[F].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let L=0,I=b.length;L<I;++L){let F=b[L],N=F.start,U=F.count;for(let P=N,C=Math.min(e.count,N+U);P<C;P+=3)_(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new G,E=new G,S=new G,y=new G;function T(L){S.fromBufferAttribute(s,L),y.copy(S);let I=a[L];M.copy(I),M.sub(S.multiplyScalar(S.dot(I))).normalize(),M.lengthSq()===0&&(Math.abs(y.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(y,M).normalize()),E.crossVectors(y,I);let N=E.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,N)}for(let L=0,I=n.count;L<I;++L)c[L]&&T(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ns.fromBufferAttribute(e,t),ns.normalize(),e.setXYZ(t,ns.x,ns.y,ns.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Jt(d,h,u)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ra=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zd,this.updateRanges=[],this.version=0,this.uuid=Os()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Mp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Os()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var $n=new G,Mo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Oh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix4(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyNormalMatrix(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.transformDirection(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):F0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):O0(e,this.data.array)}},Zu=new G,mx=new G,gx=new lt,Vi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zu.subVectors(n,t).cross(mx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Zu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gx.getNormalMatrix(e),s=this.coplanarPoint(Zu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xx=0,qi=class extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Os(),this.name="",this.type="Material",this.blending=Po,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yd,this.blendDst=vd,this.blendEquation=Ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=T0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yc,this.stencilZFail=yc,this.stencilZPass=yc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Vi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Cr=class extends qi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},no,ca=new G,io=new G,so=new G,ro=new fe,ha=new fe,z0=new ke,ql=new G,ua=new G,Yl=new G,bp=new fe,$u=new fe,wp=new fe,bo=class extends En{constructor(e=new Cr){if(super(),this.isSprite=!0,this.type="Sprite",no===void 0){no=new Rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ra(t,5);no.setIndex([0,1,2,0,2,3]),no.setAttribute("position",new Mo(n,3,0,!1)),no.setAttribute("uv",new Mo(n,2,3,!1))}this.geometry=no,this.material=e,this.center=new fe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&st('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),io.setFromMatrixScale(this.matrixWorld),z0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),so.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&io.multiplyScalar(-so.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Zl(ql.set(-.5,-.5,0),so,o,io,s,r),Zl(ua.set(.5,-.5,0),so,o,io,s,r),Zl(Yl.set(.5,.5,0),so,o,io,s,r),bp.set(0,0),$u.set(1,0),wp.set(1,1);let a=e.ray.intersectTriangle(ql,ua,Yl,!1,ca);if(a===null&&(Zl(ua.set(-.5,.5,0),so,o,io,s,r),$u.set(0,1),a=e.ray.intersectTriangle(ql,Yl,ua,!1,ca),a===null))return;let l=e.ray.origin.distanceTo(ca);l<e.near||l>e.far||t.push({distance:l,point:ca.clone(),uv:_o.getInterpolation(ca,ql,ua,Yl,bp,$u,wp,new fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Zl(i,e,t,n,s,r){ro.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ha.x=r*ro.x-s*ro.y,ha.y=s*ro.x+r*ro.y):ha.copy(ro),i.copy(e),i.x+=ha.x,i.y+=ha.y,i.applyMatrix4(z0)}var Rs=new G,Ju=new G,$l=new G,Jl=new G,wo=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rs.copy(this.origin).addScaledVector(this.direction,t),Rs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ju.copy(e).add(t).multiplyScalar(.5),$l.copy(t).sub(e).normalize(),Jl.copy(this.origin).sub(Ju);let r=e.distanceTo(t)*.5,o=-this.direction.dot($l),a=Jl.dot(this.direction),l=-Jl.dot($l),c=Jl.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ju).addScaledVector($l,d),f}intersectSphere(e,t){if(e.radius<0)return null;Rs.subVectors(e.center,this.origin);let n=Rs.dot(this.direction),s=Rs.dot(Rs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Rs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,g=t.z-o.z,m=n.x-o.x,_=n.y-o.y,b=n.z-o.z,M=Math.abs(l),E=Math.abs(c),S=Math.abs(h),y,T,L,I,F,N,U,P,C,X,k,z;if(M>=E&&M>=S?(L=l,N=u,C=p,z=m,l>=0?(y=c,T=h,I=d,F=f,U=x,P=g,X=_,k=b):(y=h,T=c,I=f,F=d,U=g,P=x,X=b,k=_)):E>=S?(L=c,N=d,C=x,z=_,c>=0?(y=h,T=l,I=f,F=u,U=g,P=p,X=b,k=m):(y=l,T=h,I=u,F=f,U=p,P=g,X=m,k=b)):(L=h,N=f,C=g,z=b,h>=0?(y=l,T=c,I=u,F=d,U=p,P=x,X=m,k=_):(y=c,T=l,I=d,F=u,U=x,P=p,X=_,k=m)),L===0)return null;let W=y/L,$=T/L,ce=1/L,Me=I-W*N,Ve=F-$*N,ee=U-W*C,ve=P-$*C,_e=X-W*z,Ue=k-$*z,we=_e*ve-Ue*ee,ze=Me*Ue-Ve*_e,Ft=ee*Ve-ve*Me;if(s){if(we<0||ze<0||Ft<0)return null}else if((we<0||ze<0||Ft<0)&&(we>0||ze>0||Ft>0))return null;let $e=we+ze+Ft;if($e===0)return null;let je=ce*(we*N+ze*C+Ft*z);return($e>0?je<0:je>0)?null:this.at(je/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qn=class extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Sp=new ke,Er=new wo,Kl=new Xi,Ep=new G,jl=new G,Ql=new G,ec=new G,Tp=new G,Ap=new G,Rp=new G,tc=new fe,nc=new fe,ic=new fe,Ku=new vt,sc=new vt,Cp=new G,rc=new G,Mt=class extends En{constructor(e=new Rt,t=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){sc.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Ku.fromBufferAttribute(o[c],t),a?sc.addScaledVector(Ku,u):sc.addScaledVector(Ku.sub(n),u))}n.add(sc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kl.copy(n.boundingSphere),Kl.applyMatrix4(r),Er.copy(e.ray).recast(e.near),!(Kl.containsPoint(Er.origin)===!1&&(Er.intersectSphere(Kl,Ep)===null||Er.origin.distanceToSquared(Ep)>(e.far-e.near)**2))&&(Sp.copy(r).invert(),Er.copy(e.ray).applyMatrix4(Sp),!(n.boundingBox!==null&&Er.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Er)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=_,E=b;M<E;M+=3){let S=a.getX(M),y=a.getX(M+1),T=a.getX(M+2);s=oc(this,m,e,n,c,h,u,S,y,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=a.getX(g),b=a.getX(g+1),M=a.getX(g+2);s=oc(this,o,e,n,c,h,u,_,b,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=_,E=b;M<E;M+=3){let S=M,y=M+1,T=M+2;s=oc(this,m,e,n,c,h,u,S,y,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=g,b=g+1,M=g+2;s=oc(this,o,e,n,c,h,u,_,b,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function _x(i,e,t,n,s,r,o,a){let l;if(e.side===Nn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===sr,a),l===null)return null;rc.copy(a),rc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(rc);return c<t.near||c>t.far?null:{distance:c,point:rc.clone(),object:i}}function oc(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,jl),i.getVertexAttribute("position",l,Ql),i.getVertexAttribute("position",c,ec);let h=_x(i,e,t,n,jl,Ql,ec,Cp);if(h){let u=new G;_o.getBarycoord(Cp,jl,Ql,ec,u),s&&(i.getVertexAttribute("uv",a,tc),i.getVertexAttribute("uv",l,nc),i.getVertexAttribute("uv",c,ic),h.uv=new fe().addScaledVector(tc,u.x).addScaledVector(nc,u.y).addScaledVector(ic,u.z)),r&&(i.getVertexAttribute("uv1",a,tc),i.getVertexAttribute("uv1",l,nc),i.getVertexAttribute("uv1",c,ic),h.uv1=new fe().addScaledVector(tc,u.x).addScaledVector(nc,u.y).addScaledVector(ic,u.z)),o&&(i.getVertexAttribute("normal",a,Tp),i.getVertexAttribute("normal",l,Ap),i.getVertexAttribute("normal",c,Rp),h.normal=new G().addScaledVector(Tp,u.x).addScaledVector(Ap,u.y).addScaledVector(Rp,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new G,materialIndex:0};_o.getNormal(jl,Ql,ec,d.normal),h.face=d,h.barycoord=u}return h}var da=new vt,Ip=new vt,Lp=new vt,Pp=new vt,fa=new vt,ac=new G,ju=new Xi,Dp=new ke,Qu=new wo,Ca=class extends Mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sd,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ac),this.boundingBox.expandByPoint(ac)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ac),this.boundingSphere.expandByPoint(ac)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ju.copy(this.boundingSphere),ju.applyMatrix4(s),e.ray.intersectsSphere(ju)!==!1&&(Dp.copy(s).invert(),Qu.copy(e.ray).applyMatrix4(Dp),!(this.boundingBox!==null&&Qu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Qu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(fa.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,fa),n.x=fa.x,n.y=fa.y,n.z=fa.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===sd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===b0?this.bindMatrixInverse.copy(this.bindMatrix).invert():nt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Ip.fromBufferAttribute(s.attributes.skinIndex,e),Lp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(da.copy(t),t.set(0,0,0,0)):(da.set(t.x,t.y,t.z,1),t.set(0,0,0)),da.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Lp.getComponent(r);if(o!==0){let a=Ip.getComponent(r);Pp.copy(da).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Pp,o)}}return t.isVector4&&(t.w=da.w),t.applyMatrix4(this.bindMatrixInverse)}},So=class extends En{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ii=class extends Kn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=rn,h=rn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Np=new ke,yx=new ke,Ia=class i{constructor(e=[],t=[]){this.uuid=Os(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){nt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:yx;Np.multiplyMatrices(a,t[r]),Np.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ii(t,e,e,yi,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(nt("Skeleton: No bone found with UUID:",r),o=new So),this.bones.push(o),this.boneInverses.push(new ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Is=class extends Jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oo=new ke,Up=new ke,lc=[],Fp=new Wi,vx=new ke,pa=new Mt,ma=new Xi,dn=class extends Mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oo),Fp.copy(e.boundingBox).applyMatrix4(oo),this.boundingBox.union(Fp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oo),ma.copy(e.boundingSphere).applyMatrix4(oo),this.boundingSphere.union(ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(n),e.ray.intersectsSphere(ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,oo),Up.multiplyMatrices(n,oo),pa.matrixWorld=Up,pa.raycast(e,lc);for(let o=0,a=lc.length;o<a;o++){let l=lc[o];l.instanceId=r,l.object=this,t.push(l)}lc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ii(new Float32Array(s*this.count),s,this.count,nh,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Tr=new Xi,Mx=new fe(.5,.5),cc=new G,Qs=class{constructor(e=new Vi,t=new Vi,n=new Vi,s=new Vi,r=new Vi,o=new Vi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ci,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],b=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-o,f-h,m-p,E-_).normalize(),s[1].setComponents(c+o,f+h,m+p,E+_).normalize(),s[2].setComponents(c+a,f+u,m+x,E+b).normalize(),s[3].setComponents(c-a,f-u,m-x,E-b).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,f-d,m-g,E-M).normalize();else if(s[4].setComponents(c-l,f-d,m-g,E-M).normalize(),t===Ci)s[5].setComponents(c+l,f+d,m+g,E+M).normalize();else if(t===fo)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(e){Tr.center.set(0,0,0);let t=Mx.distanceTo(e.center);return Tr.radius=.7071067811865476+t,Tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(cc.x=s.normal.x>0?e.max.x:e.min.x,cc.y=s.normal.y>0?e.max.y:e.min.y,cc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Op=new ke,Pc=class i{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Op.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qs),n[s].setFromProjectionMatrix(Op,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Dc=class extends qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bp=new ke,cd=new wo,hc=new Xi,uc=new G,Eo=class extends En{constructor(e=new Rt,t=new Dc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(s),hc.radius+=r,e.ray.intersectsSphere(hc)===!1)return;Bp.copy(s).invert(),cd.copy(e.ray).applyMatrix4(Bp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);uc.fromBufferAttribute(u,g),zp(uc,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)uc.fromBufferAttribute(u,p),zp(uc,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zp(i,e,t,n,s,r,o){let a=cd.distanceSqToPoint(i);if(a<t){let l=new G;cd.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var La=class extends Kn{constructor(e=[],t=Ns,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pa=class extends Kn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ls=class extends Kn{constructor(e,t,n=Zi,s,r,o,a=rn,l=rn,c,h=os,u=1){if(h!==os&&h!==us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Da=class extends Ls{constructor(e,t=Zi,n=Ns,s,r,o=rn,a=rn,l,c=os){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Na=class extends Kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},si=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2));function p(x,g,m,_,b,M,E,S,y,T,L){let I=M/y,F=E/T,N=M/2,U=E/2,P=S/2,C=y+1,X=T+1,k=0,z=0,W=new G;for(let $=0;$<X;$++){let ce=$*F-U;for(let Me=0;Me<C;Me++){let Ve=Me*I-N;W[x]=Ve*_,W[g]=ce*b,W[m]=P,c.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[m]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(Me/y),u.push(1-$/T),k+=1}}for(let $=0;$<T;$++)for(let ce=0;ce<y;ce++){let Me=d+ce+C*$,Ve=d+ce+C*($+1),ee=d+(ce+1)+C*($+1),ve=d+(ce+1)+C*$;l.push(Me,Ve,ve),l.push(Ve,ee,ve),z+=6}a.addGroup(f,z,L),f+=z,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ir=class i extends Rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new G,h=new fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(a,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ri=class i extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],g=n/2,m=0;_(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function _(){let M=new G,E=new G,S=0,y=(t-e)/n;for(let T=0;T<=r;T++){let L=[],I=T/r,F=I*(t-e)+e;for(let N=0;N<=s;N++){let U=N/s,P=U*l+a,C=Math.sin(P),X=Math.cos(P);E.x=F*C,E.y=-I*n+g,E.z=F*X,u.push(E.x,E.y,E.z),M.set(C,y,X).normalize(),d.push(M.x,M.y,M.z),f.push(U,1-I),L.push(p++)}x.push(L)}for(let T=0;T<s;T++)for(let L=0;L<r;L++){let I=x[L][T],F=x[L+1][T],N=x[L+1][T+1],U=x[L][T+1];(e>0||L!==0)&&(h.push(I,F,U),S+=3),(t>0||L!==r-1)&&(h.push(F,N,U),S+=3)}c.addGroup(m,S,0),m+=S}function b(M){let E=p,S=new fe,y=new G,T=0,L=M===!0?e:t,I=M===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*I,0),d.push(0,I,0),f.push(.5,.5),p++;let F=p;for(let N=0;N<=s;N++){let P=N/s*l+a,C=Math.cos(P),X=Math.sin(P);y.x=L*X,y.y=g*I,y.z=L*C,u.push(y.x,y.y,y.z),d.push(0,I,0),S.x=C*.5+.5,S.y=X*.5*I+.5,f.push(S.x,S.y),p++}for(let N=0;N<s;N++){let U=E+N,P=F+N;M===!0?h.push(P,P+1,U):h.push(P+1,P,U),T+=3}c.addGroup(m,T,M===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ua=class i extends ri{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fa=class i extends Rt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(r.slice(),3)),this.setAttribute("uv",new Ze(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let b=new G,M=new G,E=new G;for(let S=0;S<t.length;S+=3)f(t[S+0],b),f(t[S+1],M),f(t[S+2],E),l(b,M,E,_)}function l(_,b,M,E){let S=E+1,y=[];for(let T=0;T<=S;T++){y[T]=[];let L=_.clone().lerp(M,T/S),I=b.clone().lerp(M,T/S),F=S-T;for(let N=0;N<=F;N++)N===0&&T===S?y[T][N]=L:y[T][N]=L.clone().lerp(I,N/F)}for(let T=0;T<S;T++)for(let L=0;L<2*(S-T)-1;L++){let I=Math.floor(L/2);L%2===0?(d(y[T][I+1]),d(y[T+1][I]),d(y[T][I])):(d(y[T][I+1]),d(y[T+1][I+1]),d(y[T+1][I]))}}function c(_){let b=new G;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(_),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let _=new G;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let M=g(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;o.push(M,1-E)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let b=o[_+0],M=o[_+2],E=o[_+4],S=Math.max(b,M,E),y=Math.min(b,M,E);S>.9&&y<.1&&(b<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,b){let M=_*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function p(){let _=new G,b=new G,M=new G,E=new G,S=new fe,y=new fe,T=new fe;for(let L=0,I=0;L<r.length;L+=9,I+=6){_.set(r[L+0],r[L+1],r[L+2]),b.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),S.set(o[I+0],o[I+1]),y.set(o[I+2],o[I+3]),T.set(o[I+4],o[I+5]),E.copy(_).add(b).add(M).divideScalar(3);let F=g(E);x(S,I+0,_,F),x(y,I+2,b,F),x(T,I+4,M,F)}}function x(_,b,M,E){E<0&&_.x===1&&(o[b]=_.x-1),M.x===0&&M.z===0&&(o[b]=E/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new fe:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],o=[],a=new G,l=new ke;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(xt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},To=class extends xi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Nc=class extends To{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hd(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var kp=new G,Hp=new G,ed=new Hd,td=new Hd,nd=new Hd,Ao=class extends xi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Hp.subVectors(s[0],s[1]).add(s[0]),c=Hp);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(kp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=kp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),ed.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,g),td.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,g),nd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(ed.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),td.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),nd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ed.calc(l),td.calc(l),nd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function bx(i,e){let t=1-i;return t*t*e}function wx(i,e){return 2*(1-i)*i*e}function Sx(i,e){return i*i*e}function xa(i,e,t,n){return bx(i,e)+wx(i,t)+Sx(i,n)}function Ex(i,e){let t=1-i;return t*t*t*e}function Tx(i,e){let t=1-i;return 3*t*t*i*e}function Ax(i,e){return 3*(1-i)*i*i*e}function Rx(i,e){return i*i*i*e}function _a(i,e,t,n,s){return Ex(i,e)+Tx(i,t)+Ax(i,n)+Rx(i,s)}var Oa=class extends xi{constructor(e=new fe,t=new fe,n=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_a(e,s.x,r.x,o.x,a.x),_a(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uc=class extends xi{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_a(e,s.x,r.x,o.x,a.x),_a(e,s.y,r.y,o.y,a.y),_a(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ba=class extends xi{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fc=class extends xi{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends xi{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xa(e,s.x,r.x,o.x),xa(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends xi{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xa(e,s.x,r.x,o.x),xa(e,s.y,r.y,o.y),xa(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Gp(a,l.x,c.x,h.x,u.x),Gp(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},Oc=Object.freeze({__proto__:null,ArcCurve:Nc,CatmullRomCurve3:Ao,CubicBezierCurve:Oa,CubicBezierCurve3:Uc,EllipseCurve:To,LineCurve:Ba,LineCurve3:Fc,QuadraticBezierCurve:za,QuadraticBezierCurve3:ka,SplineCurve:Ha}),Bc=class extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Oc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ga=class extends Bc{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ba(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new za(this.currentPoint.clone(),new fe(e,t),new fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Oa(this.currentPoint.clone(),new fe(e,t),new fe(n,s),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ha(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new To(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ls=class extends Ga{constructor(e){super(e),this.uuid=Os(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ga().fromJSON(s))}return this}};function Cx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=k0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Nx(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Va(r,o,t,a,l,c,0),o}function k0(i,e,t,n,s){let r;if(s===Xx(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Vp(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Vp(o/n|0,i[o],i[o+1],r);return r&&Ro(r,r.next)&&(Xa(r),r=r.next),r}function Lr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ro(t,t.next)||sn(t.prev,t,t.next)===0)){if(Xa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Va(i,e,t,n,s,r,o){if(!i)return;!o&&r&&zx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Lx(i,n,s,r):Ix(i)){e.push(l.i,i.i,c.i),Xa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Px(Lr(i),e),Va(i,e,t,n,s,r,2)):o===2&&Dx(i,e,t,n,s,r):Va(Lr(i),e,t,n,s,r,1);break}}}function Ix(i){let e=i.prev,t=i,n=i.next;if(sn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ga(s,a,r,l,o,c,p.x,p.y)&&sn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Lx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(sn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),x=Math.max(a,l,c),g=Math.max(h,u,d),m=hd(f,p,e,t,n),_=hd(x,g,e,t,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=m&&M&&M.z<=_;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&ga(a,h,l,u,c,d,b.x,b.y)&&sn(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&ga(a,h,l,u,c,d,M.x,M.y)&&sn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&ga(a,h,l,u,c,d,b.x,b.y)&&sn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&ga(a,h,l,u,c,d,M.x,M.y)&&sn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Px(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ro(n,s)&&G0(n,t,t.next,s)&&Wa(n,s)&&Wa(s,n)&&(e.push(n.i,t.i,s.i),Xa(t),Xa(t.next),t=i=s),t=t.next}while(t!==i);return Lr(t)}function Dx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gx(o,a)){let l=V0(o,a);o=Lr(o,o.next),l=Lr(l,l.next),Va(o,e,t,n,s,r,0),Va(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Nx(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=k0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Hx(c))}s.sort(Ux);for(let r=0;r<s.length;r++)t=Fx(s[r],t);return t}function Ux(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Fx(i,e){let t=Ox(i,e);if(!t)return e;let n=V0(t,i);return Lr(n,n.next),Lr(t,t.next)}function Ox(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ro(i,t))return t;do{if(Ro(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&H0(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Wa(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Bx(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Bx(i,e){return sn(i.prev,i,e.prev)<0&&sn(e.next,i,i.next)<0}function zx(i,e,t,n){let s=i;do s.z===0&&(s.z=hd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kx(s)}function kx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function hd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Hx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function H0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ga(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&H0(i,e,t,n,s,r,o,a)}function Gx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Vx(i,e)&&(Wa(i,e)&&Wa(e,i)&&Wx(i,e)&&(sn(i.prev,i,e.prev)||sn(i,e.prev,e))||Ro(i,e)&&sn(i.prev,i,i.next)>0&&sn(e.prev,e,e.next)>0)}function sn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ro(i,e){return i.x===e.x&&i.y===e.y}function G0(i,e,t,n){let s=fc(sn(i,e,t)),r=fc(sn(i,e,n)),o=fc(sn(t,n,i)),a=fc(sn(t,n,e));return!!(s!==r&&o!==a||s===0&&dc(i,t,e)||r===0&&dc(i,n,e)||o===0&&dc(t,i,n)||a===0&&dc(t,e,n))}function dc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fc(i){return i>0?1:i<0?-1:0}function Vx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&G0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Wa(i,e){return sn(i.prev,i,i.next)<0?sn(i,e,i.next)>=0&&sn(i,i.prev,e)>=0:sn(i,e,i.prev)<0||sn(i,i.next,e)<0}function Wx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function V0(i,e){let t=ud(i.i,i.x,i.y),n=ud(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Vp(i,e,t,n){let s=ud(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ud(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var dd=class{static triangulate(e,t,n=2){return Cx(e,t,n)}},Ar=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Wp(e),Xp(n,e);let o=e.length;t.forEach(Wp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Xp(n,t[l]);let a=dd.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Wp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Xp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ps=class i extends Rt{constructor(e=new ls([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ze(s,3)),this.setAttribute("uv",new Ze(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:qx,b,M=!1,E,S,y,T;if(m){b=m.getSpacedPoints(h),M=!0,d=!1;let he=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,he),S=new G,y=new G,T=new G}d||(g=0,f=0,p=0,x=0);let L=a.extractPoints(c),I=L.shape,F=L.holes;!Ar.isClockWise(I)&&(I=I.reverse());for(let he=0,Se=F.length;he<Se;he++){let be=F[he];Ar.isClockWise(be)&&(F[he]=be.reverse())}function U(he){let be=10000000000000001e-36,xe=he[0];for(let Te=1;Te<=he.length;Te++){let Qe=Te%he.length,Pe=he[Qe],ht=Pe.x-xe.x,ot=Pe.y-xe.y,It=ht*ht+ot*ot,q=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(xe.x),Math.abs(xe.y)),qt=be*q*q;if(It<=qt){he.splice(Qe,1),Te--;continue}xe=Pe}}U(I),F.forEach(U);let P=F.length,C=I;for(let he=0;he<P;he++){let Se=F[he];I=I.concat(Se)}function X(he,Se,be){return Se||st("ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(Se,be)}let k=I.length;function z(he,Se,be){let xe,Te,Qe,Pe=he.x-Se.x,ht=he.y-Se.y,ot=be.x-he.x,It=be.y-he.y,q=Pe*Pe+ht*ht,qt=Pe*It-ht*ot;if(Math.abs(qt)>Number.EPSILON){let ut=Math.sqrt(q),zt=Math.sqrt(ot*ot+It*It),Ee=Se.x-ht/ut,Ot=Se.y+Pe/ut,O=be.x-It/zt,B=be.y+ot/zt,w=((O-Ee)*It-(B-Ot)*ot)/(Pe*It-ht*ot);xe=Ee+Pe*w-he.x,Te=Ot+ht*w-he.y;let v=xe*xe+Te*Te;if(v<=2)return new fe(xe,Te);Qe=Math.sqrt(v/2)}else{let ut=!1;Pe>Number.EPSILON?ot>Number.EPSILON&&(ut=!0):Pe<-Number.EPSILON?ot<-Number.EPSILON&&(ut=!0):Math.sign(ht)===Math.sign(It)&&(ut=!0),ut?(xe=-ht,Te=Pe,Qe=Math.sqrt(q)):(xe=Pe,Te=ht,Qe=Math.sqrt(q/2))}return new fe(xe/Qe,Te/Qe)}let W=[];for(let he=0,Se=C.length,be=Se-1,xe=he+1;he<Se;he++,be++,xe++)be===Se&&(be=0),xe===Se&&(xe=0),W[he]=z(C[he],C[be],C[xe]);let $=[],ce,Me=W.concat();for(let he=0,Se=P;he<Se;he++){let be=F[he];ce=[];for(let xe=0,Te=be.length,Qe=Te-1,Pe=xe+1;xe<Te;xe++,Qe++,Pe++)Qe===Te&&(Qe=0),Pe===Te&&(Pe=0),ce[xe]=z(be[xe],be[Qe],be[Pe]);$.push(ce),Me=Me.concat(ce)}let Ve;if(g===0)Ve=Ar.triangulateShape(C,F);else{let he=[],Se=[];for(let be=0;be<g;be++){let xe=be/g,Te=f*Math.cos(xe*Math.PI/2),Qe=p*Math.sin(xe*Math.PI/2)+x;for(let Pe=0,ht=C.length;Pe<ht;Pe++){let ot=X(C[Pe],W[Pe],Qe);ze(ot.x,ot.y,-Te),xe===0&&he.push(ot)}for(let Pe=0,ht=P;Pe<ht;Pe++){let ot=F[Pe];ce=$[Pe];let It=[];for(let q=0,qt=ot.length;q<qt;q++){let ut=X(ot[q],ce[q],Qe);ze(ut.x,ut.y,-Te),xe===0&&It.push(ut)}xe===0&&Se.push(It)}}Ve=Ar.triangulateShape(he,Se)}let ee=Ve.length,ve=p+x;for(let he=0;he<k;he++){let Se=d?X(I[he],Me[he],ve):I[he];M?(y.copy(E.normals[0]).multiplyScalar(Se.x),S.copy(E.binormals[0]).multiplyScalar(Se.y),T.copy(b[0]).add(y).add(S),ze(T.x,T.y,T.z)):ze(Se.x,Se.y,0)}for(let he=1;he<=h;he++)for(let Se=0;Se<k;Se++){let be=d?X(I[Se],Me[Se],ve):I[Se];M?(y.copy(E.normals[he]).multiplyScalar(be.x),S.copy(E.binormals[he]).multiplyScalar(be.y),T.copy(b[he]).add(y).add(S),ze(T.x,T.y,T.z)):ze(be.x,be.y,u/h*he)}for(let he=g-1;he>=0;he--){let Se=he/g,be=f*Math.cos(Se*Math.PI/2),xe=p*Math.sin(Se*Math.PI/2)+x;for(let Te=0,Qe=C.length;Te<Qe;Te++){let Pe=X(C[Te],W[Te],xe);ze(Pe.x,Pe.y,u+be)}for(let Te=0,Qe=F.length;Te<Qe;Te++){let Pe=F[Te];ce=$[Te];for(let ht=0,ot=Pe.length;ht<ot;ht++){let It=X(Pe[ht],ce[ht],xe);M?ze(It.x,It.y+b[h-1].y,b[h-1].x+be):ze(It.x,It.y,u+be)}}}_e(),Ue();function _e(){let he=s.length/3;if(d){let Se=0,be=k*Se;for(let xe=0;xe<ee;xe++){let Te=Ve[xe];Ft(Te[2]+be,Te[1]+be,Te[0]+be)}Se=h+g*2,be=k*Se;for(let xe=0;xe<ee;xe++){let Te=Ve[xe];Ft(Te[0]+be,Te[1]+be,Te[2]+be)}}else{for(let Se=0;Se<ee;Se++){let be=Ve[Se];Ft(be[2],be[1],be[0])}for(let Se=0;Se<ee;Se++){let be=Ve[Se];Ft(be[0]+k*h,be[1]+k*h,be[2]+k*h)}}n.addGroup(he,s.length/3-he,0)}function Ue(){let he=s.length/3,Se=0;we(C,Se),Se+=C.length;for(let be=0,xe=F.length;be<xe;be++){let Te=F[be];we(Te,Se),Se+=Te.length}n.addGroup(he,s.length/3-he,1)}function we(he,Se){let be=he.length;for(;--be>=0;){let xe=be,Te=be-1;Te<0&&(Te=he.length-1);for(let Qe=0,Pe=h+g*2;Qe<Pe;Qe++){let ht=k*Qe,ot=k*(Qe+1),It=Se+xe+ht,q=Se+Te+ht,qt=Se+Te+ot,ut=Se+xe+ot;$e(It,q,qt,ut)}}}function ze(he,Se,be){l.push(he),l.push(Se),l.push(be)}function Ft(he,Se,be){je(he),je(Se),je(be);let xe=s.length/3,Te=_.generateTopUV(n,s,xe-3,xe-2,xe-1);ft(Te[0]),ft(Te[1]),ft(Te[2])}function $e(he,Se,be,xe){je(he),je(Se),je(xe),je(Se),je(be),je(xe);let Te=s.length/3,Qe=_.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);ft(Qe[0]),ft(Qe[1]),ft(Qe[3]),ft(Qe[1]),ft(Qe[2]),ft(Qe[3])}function je(he){s.push(l[he*3+0]),s.push(l[he*3+1]),s.push(l[he*3+2])}function ft(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Yx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Oc[s.type]().fromJSON(s)),new i(n,e.options)}},qx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new fe(r,o),new fe(a,l),new fe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new fe(o,1-l),new fe(c,1-u),new fe(d,1-p),new fe(x,1-m)]:[new fe(a,1-l),new fe(h,1-u),new fe(f,1-p),new fe(g,1-m)]}};function Yx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ds=class i extends Fa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},cs=class i extends Rt{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=xt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new G,d=new fe,f=new G,p=new G,x=new G,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=t;_++){let b=n+_*h*s,M=Math.sin(b),E=Math.cos(b);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*M,u.y=e[S].y,u.z=e[S].x*E,o.push(u.x,u.y,u.z),d.x=_/t,d.y=S/(e.length-1),a.push(d.x,d.y);let y=l[3*S+0]*M,T=l[3*S+1],L=l[3*S+0]*E;c.push(y,T,L)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){let M=b+_*e.length,E=M,S=M+e.length,y=M+e.length+1,T=M+1;r.push(E,S,T),r.push(y,T,S)}this.setIndex(r),this.setAttribute("position",new Ze(o,3)),this.setAttribute("uv",new Ze(a,2)),this.setAttribute("normal",new Ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},qa=class i extends Fa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ei=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let _=m*d-o;for(let b=0;b<c;b++){let M=b*u-r;p.push(M,-_,0),x.push(0,0,1),g.push(b/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let b=_+c*m,M=_+c*(m+1),E=_+1+c*(m+1),S=_+1+c*m;f.push(b,M,S),f.push(M,E,S)}this.setIndex(f),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ya=class i extends Rt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new G,p=new fe;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let _=m+g,b=_,M=_+n+1,E=_+n+2,S=_+1;a.push(b,M,S),a.push(M,E,S)}}this.setIndex(a),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var oi=class i extends Rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new G,d=new G,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],b=m/n,M=o+b*a,E=e*Math.cos(M),S=Math.sqrt(e*e-E*E),y=0;m===0&&o===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let L=T/t,I=s+L*r;u.x=-S*Math.cos(I),u.y=E,u.z=S*Math.sin(I),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(L+y,1-b),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let b=h[m][_+1],M=h[m][_],E=h[m+1][_],S=h[m+1][_+1];(m!==0||o>0)&&f.push(b,M,S),(m!==n-1||l<Math.PI)&&f.push(M,E,S)}this.setIndex(f),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ai=class i extends Rt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new G,f=new G,p=new G;for(let x=0;x<=n;x++){let g=o+x/n*a;for(let m=0;m<=s;m++){let _=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(_),f.y=(e+t*Math.cos(g))*Math.sin(_),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,_=(s+1)*(x-1)+g-1,b=(s+1)*(x-1)+g,M=(s+1)*x+g;l.push(m,_,M),l.push(_,b,M)}this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Za=class i extends Rt{constructor(e=new ka(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,l=new G,c=new fe,h=new G,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function x(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),_(),m()}function g(b){h=e.getPointAt(b/t,h);let M=o.normals[b],E=o.binormals[b];for(let S=0;S<=s;S++){let y=S/s*Math.PI*2,T=Math.sin(y),L=-Math.cos(y);l.x=L*M.x+T*E.x,l.y=L*M.y+T*E.y,l.z=L*M.z+T*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=t;b++)for(let M=1;M<=s;M++){let E=(s+1)*(b-1)+(M-1),S=(s+1)*b+(M-1),y=(s+1)*b+M,T=(s+1)*(b-1)+M;p.push(E,S,T),p.push(S,y,T)}}function _(){for(let b=0;b<=t;b++)for(let M=0;M<=s;M++)c.x=b/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Oc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Or(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(qp(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(qp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Vn(i){let e={};for(let t=0;t<i.length;t++){let n=Or(i[t]);for(let s in n)e[s]=n[s]}return e}function qp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var W0={clone:Or,merge:Vn},$x=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$x,this.fragmentShader=Jx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Or(e.uniforms),this.uniformsGroups=Zx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},zc=class extends Gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pr=class extends qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var er=class extends qi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Kc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$a=class extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=S0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ja=class extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ao(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function pc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var tr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kc=class extends tr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:od,endingEnd:od}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ad:r=e,a=2*t-n;break;case ld:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ad:o=e,l=2*n-t;break;case ld:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,b=(-1-f)*g+(1.5+f)*x+.5*p,M=f*g-f*x;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+_*o[c+E]+b*o[l+E]+M*o[u+E];return r}},Hc=class extends tr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Gc=class extends tr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vc=class extends tr{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),x=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[c+p],g=o[l+p],m=f*d+p*2,_=u[m],b=u[m+1],M=e*d+p*2,E=h[M],S=h[M+1],y=jx(n,t,_,E,s);r[p]=X0(y,x,b,S,g)}return r}};function X0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Kx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function jx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=X0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Kx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var _i=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ao(t,this.TimeBufferType),this.values=ao(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ao(e.times,Array),values:ao(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),pc(e.settings)&&(n.settings={inTangents:ao(e.settings.inTangents,Array),outTangents:ao(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case Rc:t=this.InterpolantFactoryMethodLinear;break;case _c:t=this.InterpolantFactoryMethodSmooth;break;case rd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return Rc;case this.InterpolantFactoryMethodSmooth:return _c;case this.InterpolantFactoryMethodBezier:return rd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;pc(this.settings)&&(Yp(this.settings.inTangents,e),Yp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;pc(this.settings)&&(Zp(this.settings.inTangents,e),Zp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){st("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Qg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_c,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,pc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=Rc;var nr=class extends _i{constructor(e,t,n){super(e,t,n)}};nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=ya;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}};Wc.prototype.ValueTypeName="color";var Xc=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}};Xc.prototype.ValueTypeName="number";var qc=class extends tr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)mt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ka=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new qc(this.times,this.values,this.getValueSize(),e)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends _i{constructor(e,t,n){super(e,t,n)}};ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=ya;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Yc=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}};Yc.prototype.ValueTypeName="vector";var Zc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},q0=new Zc,$c=class{constructor(e){this.manager=e!==void 0?e:q0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$c.DEFAULT_MATERIAL_NAME="__DEFAULT";var Co=class extends En{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ja=class extends Co{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},id=new ke,$p=new G,Jp=new G,Qa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$p.setFromMatrixPosition(e.matrixWorld),t.position.copy($p),Jp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){id.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(id,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===fo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(id)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mc=new G,gc=new mt,is=new G,el=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mc,gc,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,gc,is.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(mc,gc,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,gc,is.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ks=new G,Kp=new fe,jp=new fe,Hn=class extends el{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ru*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cc*2*Math.atan(Math.tan(Ru*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z),Ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z)}getViewSize(e,t){return this.getViewBounds(e,Kp,jp),t.subVectors(jp,Kp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ru*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var fd=class extends Qa{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0}},hs=class extends Co{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Dr=class extends el{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pd=class extends Qa{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tl=class extends Co{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new pd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var lo=-90,co=1,Io=class extends En{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(lo,co,e,t);s.layers=this.layers,this.add(s);let r=new Hn(lo,co,e,t);r.layers=this.layers,this.add(r);let o=new Hn(lo,co,e,t);o.layers=this.layers,this.add(o);let a=new Hn(lo,co,e,t);a.layers=this.layers,this.add(a);let l=new Hn(lo,co,e,t);l.layers=this.layers,this.add(l);let c=new Hn(lo,co,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Jc=class extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Vd="\\[\\]\\.:\\/",Qx=new RegExp("["+Vd+"]","g"),Wd="[^"+Vd+"]",e_="[^"+Vd.replace("\\.","")+"]",t_=/((?:WC+[\/:])*)/.source.replace("WC",Wd),n_=/(WCOD+)?/.source.replace("WCOD",e_),i_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wd),s_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wd),r_=new RegExp("^"+t_+n_+i_+s_+"$"),o_=["material","materials","bones","map"],xc=["__proto__","constructor","prototype"],md=class{constructor(e,t,n){let s=n||Qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qx,"")}static parseTrackName(e){let t=r_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);o_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(xc.includes(n)||xc.includes(t.objectIndex)||xc.includes(s)||xc.includes(r)){st("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){st("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=md;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pw=new Float32Array(1);var gd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Xd(i,e,t,n){let s=a_(n);switch(t){case Nd:return i*e;case nh:return i*e/s.components*s.byteLength;case ih:return i*e/s.components*s.byteLength;case or:return i*e*2/s.components*s.byteLength;case sh:return i*e*2/s.components*s.byteLength;case Ud:return i*e*3/s.components*s.byteLength;case yi:return i*e*4/s.components*s.byteLength;case rh:return i*e*4/s.components*s.byteLength;case ol:case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ll:case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ah:case ch:return Math.max(i,16)*Math.max(e,8)/4;case oh:case lh:return Math.max(i,8)*Math.max(e,8)/2;case hh:case uh:case fh:case ph:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case dh:case hl:case mh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _h:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case bh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Th:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ah:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ch:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ih:case Lh:case Ph:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Dh:case Nh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ul:case Uh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function a_(i){switch(i){case li:case Id:return{byteLength:1,components:1};case Do:case Ld:case ci:return{byteLength:2,components:1};case eh:case th:return{byteLength:2,components:4};case Zi:case Qc:case Un:return{byteLength:4,components:1};case Pd:case Dd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function pm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function m_(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let x=d[f],g=d[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let g=d[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var g_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x_=`#ifdef USE_ALPHAHASH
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
#endif`,__=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b_=`#ifdef USE_AOMAP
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
#endif`,w_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S_=`#ifdef USE_BATCHING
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
#endif`,E_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C_=`#ifdef USE_IRIDESCENCE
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
#endif`,I_=`#ifdef USE_BUMPMAP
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
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,F_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,O_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,B_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,z_=`#define PI 3.141592653589793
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
} // validated`,k_=`vec3 transformedNormal = objectNormal;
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
#endif`,H_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X_="gl_FragColor = linearToOutputTexel( gl_FragColor );",q_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y_=`#ifdef USE_ENVMAP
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
#endif`,Z_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$_=`#ifdef USE_ENVMAP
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
#endif`,J_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K_=`#ifdef USE_ENVMAP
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
#endif`,j_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ey=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ty=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ny=`#ifdef USE_GRADIENTMAP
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
}`,iy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,oy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ay=`#ifdef USE_ANISOTROPY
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
#endif`,ly=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dy=`PhysicalMaterial material;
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
#endif`,fy=`uniform sampler2D dfgLUT;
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
}`,py=`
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
#endif`,my=`#if defined( RE_IndirectDiffuse )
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
#endif`,gy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_y=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,My=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,by=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ey=`#if defined( USE_POINTS_UV )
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
#endif`,Ty=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ay=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ry=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Iy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ly=`#ifdef USE_MORPHTARGETS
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
#endif`,Py=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ny=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,By=`#ifdef USE_NORMALMAP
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
#endif`,zy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ky=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$y=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ev=`float getShadowMask() {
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
}`,tv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,iv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sv=`#ifdef USE_SKINNING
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
#endif`,rv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ov=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,av=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cv=`#ifdef USE_TRANSMISSION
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
#endif`,hv=`#ifdef USE_TRANSMISSION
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gv=`uniform sampler2D t2D;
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
}`,xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_v=`uniform float backgroundBlurriness;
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`#include <common>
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
}`,bv=`#if DEPTH_PACKING == 3200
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
}`,wv=`#define DISTANCE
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
}`,Sv=`#define DISTANCE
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`uniform float scale;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Cv=`#include <common>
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Lv=`#define LAMBERT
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
}`,Pv=`#define LAMBERT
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
}`,Dv=`#define MATCAP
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
}`,Nv=`#define MATCAP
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
}`,Uv=`#define NORMAL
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
}`,Fv=`#define NORMAL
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
}`,Ov=`#define PHONG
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
}`,Bv=`#define PHONG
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
}`,zv=`#define STANDARD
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
}`,kv=`#define STANDARD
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
}`,Hv=`#define TOON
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
}`,Gv=`#define TOON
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
}`,Vv=`uniform float size;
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Xv=`#include <common>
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
}`,qv=`uniform vec3 color;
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
}`,Yv=`uniform float rotation;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:g_,alphahash_pars_fragment:x_,alphamap_fragment:__,alphamap_pars_fragment:y_,alphatest_fragment:v_,alphatest_pars_fragment:M_,aomap_fragment:b_,aomap_pars_fragment:w_,batching_pars_vertex:S_,batching_vertex:E_,begin_vertex:T_,beginnormal_vertex:A_,bsdfs:R_,iridescence_fragment:C_,bumpmap_pars_fragment:I_,clipping_planes_fragment:L_,clipping_planes_pars_fragment:P_,clipping_planes_pars_vertex:D_,clipping_planes_vertex:N_,color_fragment:U_,color_pars_fragment:F_,color_pars_vertex:O_,color_vertex:B_,common:z_,defaultnormal_vertex:k_,displacementmap_pars_vertex:H_,displacementmap_vertex:G_,emissivemap_fragment:V_,emissivemap_pars_fragment:W_,colorspace_fragment:X_,colorspace_pars_fragment:q_,envmap_fragment:Y_,envmap_common_pars_fragment:Z_,envmap_pars_fragment:$_,envmap_pars_vertex:J_,envmap_physical_pars_fragment:ay,envmap_vertex:K_,fog_vertex:j_,fog_pars_vertex:Q_,fog_fragment:ey,fog_pars_fragment:ty,gradientmap_pars_fragment:ny,lightmap_pars_fragment:iy,lights_lambert_fragment:sy,lights_lambert_pars_fragment:ry,lights_pars_begin:oy,lights_toon_fragment:ly,lights_toon_pars_fragment:cy,lights_phong_fragment:hy,lights_phong_pars_fragment:uy,lights_physical_fragment:dy,lights_physical_pars_fragment:fy,lights_fragment_begin:py,lights_fragment_maps:my,lights_fragment_end:gy,lightprobes_pars_fragment:xy,logdepthbuf_fragment:_y,logdepthbuf_pars_fragment:yy,logdepthbuf_pars_vertex:vy,logdepthbuf_vertex:My,map_fragment:by,map_pars_fragment:wy,map_particle_fragment:Sy,map_particle_pars_fragment:Ey,metalnessmap_fragment:Ty,metalnessmap_pars_fragment:Ay,morphinstance_vertex:Ry,morphcolor_vertex:Cy,morphnormal_vertex:Iy,morphtarget_pars_vertex:Ly,morphtarget_vertex:Py,normal_fragment_begin:Dy,normal_fragment_maps:Ny,normal_pars_fragment:Uy,normal_pars_vertex:Fy,normal_vertex:Oy,normalmap_pars_fragment:By,clearcoat_normal_fragment_begin:zy,clearcoat_normal_fragment_maps:ky,clearcoat_pars_fragment:Hy,iridescence_pars_fragment:Gy,opaque_fragment:Vy,packing:Wy,premultiplied_alpha_fragment:Xy,project_vertex:qy,dithering_fragment:Yy,dithering_pars_fragment:Zy,roughnessmap_fragment:$y,roughnessmap_pars_fragment:Jy,shadowmap_pars_fragment:Ky,shadowmap_pars_vertex:jy,shadowmap_vertex:Qy,shadowmask_pars_fragment:ev,skinbase_vertex:tv,skinning_pars_vertex:nv,skinning_vertex:iv,skinnormal_vertex:sv,specularmap_fragment:rv,specularmap_pars_fragment:ov,tonemapping_fragment:av,tonemapping_pars_fragment:lv,transmission_fragment:cv,transmission_pars_fragment:hv,uv_pars_fragment:uv,uv_pars_vertex:dv,uv_vertex:fv,worldpos_vertex:pv,background_vert:mv,background_frag:gv,backgroundCube_vert:xv,backgroundCube_frag:_v,cube_vert:yv,cube_frag:vv,depth_vert:Mv,depth_frag:bv,distance_vert:wv,distance_frag:Sv,equirect_vert:Ev,equirect_frag:Tv,linedashed_vert:Av,linedashed_frag:Rv,meshbasic_vert:Cv,meshbasic_frag:Iv,meshlambert_vert:Lv,meshlambert_frag:Pv,meshmatcap_vert:Dv,meshmatcap_frag:Nv,meshnormal_vert:Uv,meshnormal_frag:Fv,meshphong_vert:Ov,meshphong_frag:Bv,meshphysical_vert:zv,meshphysical_frag:kv,meshtoon_vert:Hv,meshtoon_frag:Gv,points_vert:Vv,points_frag:Wv,shadow_vert:Xv,shadow_frag:qv,sprite_vert:Yv,sprite_frag:Zv},ml=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new La(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new si(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:Or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:Nr});r.uniforms.tEquirect.value=t;let o=new Mt(s,r),a=t.minFilter;return t.minFilter===Us&&(t.minFilter=un),new Io(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},kh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Io(1,10,null),this._boxMesh=new Mt(new si(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ns||e.mapping===rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Z0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Y0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Z0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Y0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hh(i,e,t){return new ml(i,{minFilter:Us,generateMipmaps:e,type:ci,colorSpace:Rr,depthBuffer:t})}function Uo(i,e,t){return new Gn({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:Nn,blending:Nr,depthTest:!1,depthWrite:!1})}function Y0(i){return Uo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Z0(i){return Uo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $v=256,$0=256,Jv=512,Zd=class{constructor(e){this._cubeMapGenerator=new kh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Fh(6/r),16),$v),a=Math.min(2*o,$0),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Hh(o,!1,!1),n.texture.minFilter=un);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Kv());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ns||e.mapping===rr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Fh(s),$0),Jv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Kv(){return Uo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ne={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},fs={basic:{uniforms:Vn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Vn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Vn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Vn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Vn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Vn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Vn([Ne.points,Ne.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Vn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Vn([Ne.common,Ne.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Vn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Vn([Ne.sprite,Ne.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:Vn([Ne.common,Ne.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:Vn([Ne.lights,Ne.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};fs.physical={uniforms:Vn([fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Bh={r:0,b:0,g:0},jv=new ke,mm=new lt;mm.set(-1,0,0,0,1,0,0,0,1);function Qv(i,e,t,n,s,r){let o=new Ye(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function x(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let y=S.mapping;(y===Ns||y===rr||y===sl||y===rl)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(E):S=e.get(S)}return S}function g(E){let S=E.background,y=f.get(E);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},f.set(E,y));let T=E.backgroundBlurriness;if(y.texture!==S||y.version!==S.pmremVersion||y.blurriness!==T){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new Zd(i)),y.renderTarget=p.fromTexture(S,T,y.renderTarget),y.texture!==S&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),S.addEventListener("dispose",y.onTextureDispose),y.texture=S),y.version=S.pmremVersion,y.blurriness=T}return y.renderTarget.texture}function m(E){let S=!1,y=x(E);y===null?b(o,a):y&&y.isColor&&(b(y,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,S){let y=x(S);y&&y.isCubeTexture?(c===void 0&&(c=new Mt(new si(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Or(fs.backgroundCube.uniforms),vertexShader:fs.backgroundCube.vertexShader,fragmentShader:fs.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jv.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mm),c.material.toneMapped=At.getTransfer(y.colorSpace)!==kt,(h!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Mt(new ei(2,2),new Gn({name:"BackgroundMaterial",uniforms:Or(fs.background.uniforms),vertexShader:fs.background.vertexShader,fragmentShader:fs.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=At.getTransfer(y.colorSpace)!==kt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,S){E.getRGB(Bh,Gd(i)),t.buffers.color.setClear(Bh.r,Bh.g,Bh.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),a=S,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,b(o,a)},render:m,addToRenderList:_,dispose:M}}function e1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(F,N,U,P,C){let X=!1,k=u(F,P,U,N);r!==k&&(r=k,c(r.object)),X=f(F,P,U,C),X&&p(F,P,U,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(F,N,U,P),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,N,U,P){let C=P.wireframe===!0,X=n[N.id];X===void 0&&(X={},n[N.id]=X);let k=F.isInstancedMesh===!0?F.id:0,z=X[k];z===void 0&&(z={},X[k]=z);let W=z[U.id];W===void 0&&(W={},z[U.id]=W);let $=W[C];return $===void 0&&($=d(l()),W[C]=$),$}function d(F){let N=[],U=[],P=[];for(let C=0;C<t;C++)N[C]=0,U[C]=0,P[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:U,attributeDivisors:P,object:F,attributes:{},index:null}}function f(F,N,U,P){let C=r.attributes,X=N.attributes,k=0,z=U.getAttributes();for(let W in z)if(z[W].location>=0){let ce=C[W],Me=X[W];if(Me===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(Me=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(Me=F.instanceColor)),ce===void 0||ce.attribute!==Me||Me&&ce.data!==Me.data)return!0;k++}return r.attributesNum!==k||r.index!==P}function p(F,N,U,P){let C={},X=N.attributes,k=0,z=U.getAttributes();for(let W in z)if(z[W].location>=0){let ce=X[W];ce===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(ce=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(ce=F.instanceColor));let Me={};Me.attribute=ce,ce&&ce.data&&(Me.data=ce.data),C[W]=Me,k++}r.attributes=C,r.attributesNum=k,r.index=P}function x(){let F=r.newAttributes;for(let N=0,U=F.length;N<U;N++)F[N]=0}function g(F){m(F,0)}function m(F,N){let U=r.newAttributes,P=r.enabledAttributes,C=r.attributeDivisors;U[F]=1,P[F]===0&&(i.enableVertexAttribArray(F),P[F]=1),C[F]!==N&&(i.vertexAttribDivisor(F,N),C[F]=N)}function _(){let F=r.newAttributes,N=r.enabledAttributes;for(let U=0,P=N.length;U<P;U++)N[U]!==F[U]&&(i.disableVertexAttribArray(U),N[U]=0)}function b(F,N,U,P,C,X,k){k===!0?i.vertexAttribIPointer(F,N,U,C,X):i.vertexAttribPointer(F,N,U,P,C,X)}function M(F,N,U,P){x();let C=P.attributes,X=U.getAttributes(),k=N.defaultAttributeValues;for(let z in X){let W=X[z];if(W.location>=0){let $=C[z];if($===void 0&&(z==="instanceMatrix"&&F.instanceMatrix&&($=F.instanceMatrix),z==="instanceColor"&&F.instanceColor&&($=F.instanceColor)),$!==void 0){let ce=$.normalized,Me=$.itemSize,Ve=e.get($);if(Ve===void 0)continue;let ee=Ve.buffer,ve=Ve.type,_e=Ve.bytesPerElement,Ue=ve===i.INT||ve===i.UNSIGNED_INT||$.gpuType===Qc;if($.isInterleavedBufferAttribute){let we=$.data,ze=we.isInterleavedBuffer===!0?we.stride:we.itemSize,Ft=$.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let $e=0;$e<W.locationSize;$e++)m(W.location+$e,we.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let $e=0;$e<W.locationSize;$e++)g(W.location+$e);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let $e=0;$e<W.locationSize;$e++)b(W.location+$e,Me/W.locationSize,ve,ce,ze*_e,(Ft+Me/W.locationSize*$e)*_e,Ue)}else{if($.isInstancedBufferAttribute){for(let we=0;we<W.locationSize;we++)m(W.location+we,$.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let we=0;we<W.locationSize;we++)g(W.location+we);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let we=0;we<W.locationSize;we++)b(W.location+we,Me/W.locationSize,ve,ce,Me*_e,Me/W.locationSize*we*_e,Ue)}}else if(k!==void 0){let ce=k[z];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(W.location,ce);break;case 3:i.vertexAttrib3fv(W.location,ce);break;case 4:i.vertexAttrib4fv(W.location,ce);break;default:i.vertexAttrib1fv(W.location,ce)}}}}_()}function E(){L();for(let F in n){let N=n[F];for(let U in N){let P=N[U];for(let C in P){let X=P[C];for(let k in X)h(X[k].object),delete X[k];delete P[C]}}delete n[F]}}function S(F){if(n[F.id]===void 0)return;let N=n[F.id];for(let U in N){let P=N[U];for(let C in P){let X=P[C];for(let k in X)h(X[k].object),delete X[k];delete P[C]}}delete n[F.id]}function y(F){for(let N in n){let U=n[N];for(let P in U){let C=U[P];if(C[F.id]===void 0)continue;let X=C[F.id];for(let k in X)h(X[k].object),delete X[k];delete C[F.id]}}}function T(F){for(let N in n){let U=n[N],P=F.isInstancedMesh===!0?F.id:0,C=U[P];if(C!==void 0){for(let X in C){let k=C[X];for(let z in k)h(k[z].object),delete k[z];delete C[X]}delete U[P],Object.keys(U).length===0&&delete n[N]}}}function L(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function t1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function n1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==yi&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let T=y===ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==li&&y!==Un&&!T&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:M,maxSamples:E,samples:S}}function i1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Vi,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,b=_*4,M=m.clippingState||null;l.value=M,M=h(p,d,b,f);for(let E=0;E!==b;++E)M[E]=t[E];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,M=f;b!==x;++b,M+=4)o.copy(u[b]).applyMatrix4(_,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var J0=256,s1=3,r1=20,gm=256,xm=16,o1=3,a1=new G,l1=new Ye,Gh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new kh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=a1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(l1));let g=new Io(n,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(J0,Fh(e))}_fromTexture(e,t){e.mapping===Ns||e.mapping===rr?this._setSize(e.image.length===0?J0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Hh(e,!1,!1),n=Math.log2(e)-s1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=c1(),this._integrationMaterial=h1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-o1)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(gm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=u1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function c1(){return Uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gm}u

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
	`)}function h1(){return Uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xm}},`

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
	`)}function u1(){return Uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r1}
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
	`)}function d1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===sl||f===rl)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new ml(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===sl||f===rl,x=f===Ns||f===rr;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Gh(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new Gh(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===sl?d.mapping=Ns:f===rl&&(d.mapping=rr),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function f1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&rs("WebGLRenderer: "+n+" extension not supported."),s}}}function p1(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=x!==null?x.count:g.count-1,b=g.count>=65535?vo:yo,M=new b(Math.ceil(_/3)*6,1),E=M.array;if(x!==null){let y=x.array;m=x.version;for(let T=0,L=0;T<_;T+=3){let I=y[T+0],F=y[T+1],N=y[T+2];E[L++]=I,E[L++]=F,E[L++]=F,E[L++]=N,E[L++]=N,E[L++]=I}}else{m=g.version;for(let y=0,T=0;y<_;y+=3){let L=y+0,I=y+1,F=y+2;E[T++]=L,E[T++]=I,E[T++]=I,E[T++]=F,E[T++]=F,E[T++]=L}}M.version=m;let S=r.get(p);S&&e.remove(S),r.set(p,M)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function m1(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function g1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:st("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function x1(i,e,t){let n=new WeakMap,s=new vt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let L=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let M=a.attributes.position.count*b,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*E*4*u),y=new wa(S,M,E,u);y.type=Un,y.needsUpdate=!0;let T=b*4;for(let I=0;I<u;I++){let F=g[I],N=m[I],U=_[I],P=M*E*4*I;for(let C=0;C<F.count;C++){let X=C*T;f===!0&&(s.fromBufferAttribute(F,C),S[P+X+0]=s.x,S[P+X+1]=s.y,S[P+X+2]=s.z,S[P+X+3]=0),p===!0&&(s.fromBufferAttribute(N,C),S[P+X+4]=s.x,S[P+X+5]=s.y,S[P+X+6]=s.z,S[P+X+7]=0),x===!0&&(s.fromBufferAttribute(U,C),S[P+X+8]=s.x,S[P+X+9]=s.y,S[P+X+10]=s.z,S[P+X+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:y,size:new fe(M,E)},n.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function _1(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var y1={[Md]:"LINEAR_TONE_MAPPING",[bd]:"REINHARD_TONE_MAPPING",[wd]:"CINEON_TONE_MAPPING",[Sd]:"ACES_FILMIC_TONE_MAPPING",[Td]:"AGX_TONE_MAPPING",[Ad]:"NEUTRAL_TONE_MAPPING",[Ed]:"CUSTOM_TONE_MAPPING"};function v1(i,e,t,n,s,r){let o=new jn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Rt;h.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ze([0,2,0,0,2,0],2));let u=new zc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Mt(h,u),f=new Dr(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,_=null,b=[],M=!1,E=performance.now();this.setSize=function(S,y){o.setSize(S,y),a!==null&&a.setSize(S,y),l!==null&&l.setSize(S,y);for(let T=0;T<b.length;T++){let L=b[T];L.setSize&&L.setSize(S,y)}},this.setEffects=function(S){b=S,M=b.length>0&&b[0].isRenderPass===!0;let y=o.width,T=o.height;b.length>0&&a===null&&(a=new jn(y,T,{type:ci,depthBuffer:!1,stencilBuffer:!1}),l=new jn(y,T,{type:ci,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&b.some(I=>I.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new Ls(y,T),r===!0&&(c.format=us,c.type=Fr)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let I=0;I<b.length;I++){let F=b[I];F.setSize&&F.setSize(y,T),L&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(S,y){if(g||S.toneMapping===Li&&b.length===0)return!1;if(_=y,y!==null){let T=y.width,L=y.height;(o.width!==T||o.height!==L)&&this.setSize(T,L)}return M===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=Li,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=m,g=!0;let y=performance.now(),T=(y-E)/1e3;E=y;let L=o,I=a;for(let F=0;F<b.length;F++){let N=b[F];N.enabled!==!1&&(N.render(S,I,L,T),N.needsSwap!==!1&&(L=I,I=I===a?l:a))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},At.getTransfer(p)===kt&&(u.defines.SRGB_TRANSFER="");let F=y1[x];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(_),S.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var _m=new Kn,ym=new Ls(1,1),vm=new Da(1),Mm=new wa,bm=new Sa,wm=new La,K0=[],j0=[],Q0=new Float32Array(16),em=new Float32Array(9),tm=new Float32Array(4);function Fo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=K0[s];if(r===void 0&&(r=new Float32Array(s),K0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function An(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wh(i,e){let t=j0[e];t===void 0&&(t=new Int32Array(e),j0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function M1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function b1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2fv(this.addr,e),An(t,e)}}function w1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tn(t,e))return;i.uniform3fv(this.addr,e),An(t,e)}}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4fv(this.addr,e),An(t,e)}}function E1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),An(t,e)}else{if(Tn(t,n))return;tm.set(n),i.uniformMatrix2fv(this.addr,!1,tm),An(t,n)}}function T1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),An(t,e)}else{if(Tn(t,n))return;em.set(n),i.uniformMatrix3fv(this.addr,!1,em),An(t,n)}}function A1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),An(t,e)}else{if(Tn(t,n))return;Q0.set(n),i.uniformMatrix4fv(this.addr,!1,Q0),An(t,n)}}function R1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function C1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2iv(this.addr,e),An(t,e)}}function I1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;i.uniform3iv(this.addr,e),An(t,e)}}function L1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4iv(this.addr,e),An(t,e)}}function P1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function D1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2uiv(this.addr,e),An(t,e)}}function N1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;i.uniform3uiv(this.addr,e),An(t,e)}}function U1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4uiv(this.addr,e),An(t,e)}}function Xh(i){return i.version===0&&(i.compareFunction=Bd,i.needsUpdate=!0),i}function F1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xh(ym):r=_m,t.setTexture2D(e||r,s)}function O1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||bm,s)}function B1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xh(vm):r=wm,t.setTextureCube(e||r,s)}function z1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Mm,s)}function k1(i){switch(i){case 5126:return M1;case 35664:return b1;case 35665:return w1;case 35666:return S1;case 35674:return E1;case 35675:return T1;case 35676:return A1;case 5124:case 35670:return R1;case 35667:case 35671:return C1;case 35668:case 35672:return I1;case 35669:case 35673:return L1;case 5125:return P1;case 36294:return D1;case 36295:return N1;case 36296:return U1;case 35678:case 36198:case 36298:case 36306:case 35682:return F1;case 35679:case 36299:case 36307:return O1;case 35680:case 36300:case 36308:case 36293:return B1;case 36289:case 36303:case 36311:case 36292:return z1}}function H1(i,e){i.uniform1fv(this.addr,e)}function G1(i,e){let t=Fo(e,this.size,2);i.uniform2fv(this.addr,t)}function V1(i,e){let t=Fo(e,this.size,3);i.uniform3fv(this.addr,t)}function W1(i,e){let t=Fo(e,this.size,4);i.uniform4fv(this.addr,t)}function X1(i,e){let t=Fo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function q1(i,e){let t=Fo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Y1(i,e){let t=Fo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Z1(i,e){i.uniform1iv(this.addr,e)}function $1(i,e){i.uniform2iv(this.addr,e)}function J1(i,e){i.uniform3iv(this.addr,e)}function K1(i,e){i.uniform4iv(this.addr,e)}function j1(i,e){i.uniform1uiv(this.addr,e)}function Q1(i,e){i.uniform2uiv(this.addr,e)}function eM(i,e){i.uniform3uiv(this.addr,e)}function tM(i,e){i.uniform4uiv(this.addr,e)}function nM(i,e,t){let n=this.cache,s=e.length,r=Wh(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Xh(ym):o=_m;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function iM(i,e,t){let n=this.cache,s=e.length,r=Wh(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||bm,r[o])}function sM(i,e,t){let n=this.cache,s=e.length,r=Wh(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Xh(vm):o=wm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function rM(i,e,t){let n=this.cache,s=e.length,r=Wh(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Mm,r[o])}function oM(i){switch(i){case 5126:return H1;case 35664:return G1;case 35665:return V1;case 35666:return W1;case 35674:return X1;case 35675:return q1;case 35676:return Y1;case 5124:case 35670:return Z1;case 35667:case 35671:return $1;case 35668:case 35672:return J1;case 35669:case 35673:return K1;case 5125:return j1;case 36294:return Q1;case 36295:return eM;case 36296:return tM;case 35678:case 36198:case 36298:case 36306:case 35682:return nM;case 35679:case 36299:case 36307:return iM;case 35680:case 36300:case 36308:case 36293:return sM;case 36289:case 36303:case 36311:case 36292:return rM}}var $d=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=k1(t.type)}},Jd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=oM(t.type)}},Kd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},qd=/(\w+)(\])?(\[|\.)?/g;function nm(i,e){i.seq.push(e),i.map[e.id]=e}function aM(i,e,t){let n=i.name,s=n.length;for(qd.lastIndex=0;;){let r=qd.exec(n),o=qd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){nm(t,c===void 0?new $d(a,i,e):new Jd(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Kd(a),nm(t,u)),t=u}}}var No=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);aM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function im(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var lM=37297,cM=0;function hM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var sm=new lt;function uM(i){At._getMatrix(sm,At.workingColorSpace,i);let e=`mat3( ${sm.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case va:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+hM(i.getShaderSource(e),a)}else return r}function dM(i,e){let t=uM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fM={[Md]:"Linear",[bd]:"Reinhard",[wd]:"Cineon",[Sd]:"ACESFilmic",[Td]:"AgX",[Ad]:"Neutral",[Ed]:"Custom"};function pM(i,e){let t=fM[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zh=new G;function mM(){At.getLuminanceCoefficients(zh);let i=zh.x.toFixed(4),e=zh.y.toFixed(4),t=zh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pl).join(`
`)}function xM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _M(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function pl(i){return i!==""}function om(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function am(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yM=/^[ \t]*#include +<([\w\d./]+)>/gm;function jd(i){return i.replace(yM,vM)}function vM(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jd(t)}var MM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lm(i){return i.replace(MM,bM)}function bM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var wM={[nl]:"SHADOWMAP_TYPE_PCF",[Lo]:"SHADOWMAP_TYPE_VSM"};function SM(i){return wM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var EM={[rr]:"ENVMAP_MODE_REFRACTION"};function TM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":EM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var AM={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[v0]:"ENVMAP_BLENDING_MIX",[M0]:"ENVMAP_BLENDING_ADD"};function RM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":AM[i.combine]||"ENVMAP_BLENDING_NONE"}function CM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=SM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=TM(t),u=RM(t),d=gM(t),f=xM(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(pl).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(pl).join(`
`),g.length>0&&(g+=`
`)):(x=[cm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pl).join(`
`),g=[cm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?ct.tonemapping_pars_fragment:"",t.toneMapping!==Li?pM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,dM("linearToOutputTexel",t.outputColorSpace),mM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pl).join(`
`)),o=jd(o),o=om(o,t),o=am(o,t),a=jd(a),a=om(a,t),a=am(a,t),o=lm(o),a=lm(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+x+o,b=m+g+a,M=im(s,s.VERTEX_SHADER,_),E=im(s,s.FRAGMENT_SHADER,b);s.attachShader(p,M),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(I){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(M)||"",U=s.getShaderInfoLog(E)||"",P=F.trim(),C=N.trim(),X=U.trim(),k=!0,z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,E);else{let W=rm(s,M,"vertex"),$=rm(s,E,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+W+`
`+$)}else P!==""?nt("WebGLProgram: Program Info Log:",P):(C===""||X==="")&&(z=!1);z&&(I.diagnostics={runnable:k,programLog:P,vertexShader:{log:C,prefix:x},fragmentShader:{log:X,prefix:g}})}s.deleteShader(M),s.deleteShader(E),y=new No(s,p),T=_M(s,p)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,lM)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var IM=0,Qd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ef(e),t.set(e,n)),n}},ef=class{constructor(e){this.id=IM++,this.code=e,this.usedTimes=0}};function LM(i){return i===or||i===hl||i===ul}function PM(i,e,t,n,s,r){let o=new Ea,a=new Qd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,T,L,I,F,N){let U=I.fog,P=F.geometry,C=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=e.get(y.envMap||C,X),z=d[y.type],W=n.precision;y.precision!==null&&(W=n.getMaxPrecision(y.precision),W!==y.precision&&nt("WebGLProgram.getParameters:",y.precision,"not supported, using",W,"instead."));let $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ce=$!==void 0?$.length:0,Me=0;P.morphAttributes.position!==void 0&&(Me=1),P.morphAttributes.normal!==void 0&&(Me=2),P.morphAttributes.color!==void 0&&(Me=3);let Ve,ee,ve,_e;if(z){let De=fs[z];Ve=De.vertexShader,ee=De.fragmentShader}else{Ve=y.vertexShader,ee=y.fragmentShader;let De=a.getVertexShaderStage(y),pt=a.getFragmentShaderStage(y);a.update(y,De,pt),ve=De.id,_e=pt.id}let Ue=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),ze=F.isInstancedMesh===!0,Ft=F.isBatchedMesh===!0,$e=!!y.map,je=!!y.matcap,ft=!!k,he=ft&&k.isPMREMTexture===!0,Se=!!y.aoMap,be=!!y.lightMap,xe=!!y.bumpMap&&y.wireframe===!1,Te=!!y.normalMap,Qe=!!y.displacementMap,Pe=!!y.emissiveMap,ht=!!y.metalnessMap,ot=!!y.roughnessMap,It=y.anisotropy>0,q=y.clearcoat>0,qt=y.diffuseRoughness>0,ut=y.dispersion>0,zt=y.retroreflectivity>0,Ee=y.iridescence>0,Ot=y.sheen>0,O=y.transmission>0,B=It&&!!y.anisotropyMap,w=q&&!!y.clearcoatMap,v=q&&!!y.clearcoatNormalMap,R=q&&!!y.clearcoatRoughnessMap,V=qt&&!!y.diffuseRoughnessMap,H=Ee&&!!y.iridescenceMap,j=Ee&&!!y.iridescenceThicknessMap,ne=Ot&&!!y.sheenColorMap,Z=Ot&&!!y.sheenRoughnessMap,J=!!y.specularMap,oe=!!y.specularColorMap,ae=!!y.specularIntensityMap,D=O&&!!y.transmissionMap,ie=O&&!!y.thicknessMap,de=!!y.gradientMap,pe=!!y.alphaMap,ye=y.alphaTest>0,Ce=!!y.alphaHash,Je=!!y.extensions,me=Li;y.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(me=i.toneMapping);let dt=he?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,qe={shaderID:z,shaderType:y.type,shaderName:y.name,vertexShader:Ve,fragmentShader:ee,defines:y.defines,customVertexShaderID:ve,customFragmentShaderID:_e,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:W,batching:Ft,batchingColor:Ft&&F._colorsTexture!==null,instancing:ze,instancingColor:ze&&F.instanceColor!==null,instancingMorph:ze&&F.morphTexture!==null,outputColorSpace:Ue===null?i.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:$e,matcap:je,envMap:ft,envMapMode:ft&&k.mapping,envMapPMREM:he,envMapMaxLod:he?dt.length-1:null,envMapSize:he?dt[0].width:null,aoMap:Se,lightMap:be,bumpMap:xe,normalMap:Te,displacementMap:Qe,emissiveMap:Pe,normalMapObjectSpace:Te&&y.normalMapType===E0,normalMapTangentSpace:Te&&y.normalMapType===dl,packedNormalMap:Te&&y.normalMapType===dl&&LM(y.normalMap.format),metalnessMap:ht,roughnessMap:ot,anisotropy:It,anisotropyMap:B,clearcoat:q,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:R,diffuseRoughness:qt,diffuseRoughnessMap:V,dispersion:ut,retroreflection:zt,iridescence:Ee,iridescenceMap:H,iridescenceThicknessMap:j,sheen:Ot,sheenColorMap:ne,sheenRoughnessMap:Z,specularMap:J,specularColorMap:oe,specularIntensityMap:ae,transmission:O,transmissionMap:D,thicknessMap:ie,gradientMap:de,opaque:y.transparent===!1&&y.blending===Po&&y.alphaToCoverage===!1,alphaMap:pe,alphaTest:ye,alphaHash:Ce,combine:y.combine,mapUv:$e&&f(y.map.channel),aoMapUv:Se&&f(y.aoMap.channel),lightMapUv:be&&f(y.lightMap.channel),bumpMapUv:xe&&f(y.bumpMap.channel),normalMapUv:Te&&f(y.normalMap.channel),displacementMapUv:Qe&&f(y.displacementMap.channel),emissiveMapUv:Pe&&f(y.emissiveMap.channel),metalnessMapUv:ht&&f(y.metalnessMap.channel),roughnessMapUv:ot&&f(y.roughnessMap.channel),anisotropyMapUv:B&&f(y.anisotropyMap.channel),clearcoatMapUv:w&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:R&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:V&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:H&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:j&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(y.sheenRoughnessMap.channel),specularMapUv:J&&f(y.specularMap.channel),specularColorMapUv:oe&&f(y.specularColorMap.channel),specularIntensityMapUv:ae&&f(y.specularIntensityMap.channel),transmissionMapUv:D&&f(y.transmissionMap.channel),thicknessMapUv:ie&&f(y.thicknessMap.channel),alphaMapUv:pe&&f(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Te||It),vertexNormals:!!P.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!P.attributes.uv&&($e||pe),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||P.attributes.normal===void 0&&Te===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:we,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Me,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:$e&&y.map.isVideoTexture===!0&&At.getTransfer(y.map.colorSpace)===kt,decodeVideoTextureEmissive:Pe&&y.emissiveMap.isVideoTexture===!0&&At.getTransfer(y.emissiveMap.colorSpace)===kt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===gn,flipSided:y.side===Nn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Je&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&y.extensions.multiDraw===!0||Ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function x(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)T.push(L),T.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(g(T,y),m(T,y)),T.push(y.customProgramCacheKey),T.join()}function g(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function m(y,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function _(y){let T=d[y.type],L;if(T){let I=fs[T];L=W0.clone(I.uniforms)}else L=y.uniforms;return L}function b(y,T){let L=h.get(T);return L!==void 0?++L.usedTimes:(L=new CM(i,T,y,s),c.push(L),h.set(T,L)),L}function M(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){a.remove(y)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:S}}function DM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function NM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function hm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function um(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,g,m){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=o(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=g,_.group=m),e++,_}function l(d,f,p,x,g,m,_){_.reversedDepth===!0&&(g=-g);let b=a(d,f,p,x,g,m);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):t.push(b)}function c(d,f,p,x,g,m){let _=a(d,f,p,x,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||NM),n.length>1&&n.sort(f||hm),s.length>1&&s.sort(f||hm)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function UM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new um,i.set(n,[o])):s>=r.length?(o=new um,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function FM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ye};break;case"SpotLight":t={position:new G,direction:new G,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function OM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var BM=0;function zM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function kM(i){let e=new FM,t=OM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new ke,o=new ke;function a(c){let h=0,u=0,d=0,f=0,p=0,x=0,g=0,m=0,_=0,b=0,M=0,E=0,S=0,y=0,T=0,L=0;c.sort(zM);for(let F=0,N=c.length;F<N;F++){let U=c[F],P=U.color,C=U.intensity,X=U.distance,k=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===or?k=U.shadow.map.texture:k=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=P.r*C,u+=P.g*C,d+=P.b*C;else if(U.isSunLight){let z=e.get(U);if(z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let W=U.shadow,$=t.get(U);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=k;let ce=W.getViewportCount();for(let Me=0;Me<ce;Me++)n.sunShadowMatrix[x+Me]=W.getMatrix(Me),n.sunShadowCascade[x+Me]=W._cascadeData[Me];x+=ce,p++}n.sun[f]=z,f++}else if(U.isDirectionalLight){let z=e.get(U);if(z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let W=U.shadow,$=t.get(U);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.directionalShadow[g]=$,n.directionalShadowMap[g]=k,n.directionalShadowMatrix[g]=U.shadow.matrix,E++}n.directional[g]=z,g++}else if(U.isSpotLight){let z=e.get(U);z.position.setFromMatrixPosition(U.matrixWorld),z.color.copy(P).multiplyScalar(C),z.distance=X,z.coneCos=Math.cos(U.angle),z.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),z.decay=U.decay,n.spot[_]=z;let W=U.shadow;if(U.map&&(n.spotLightMap[T]=U.map,T++,W.updateMatrices(U),U.castShadow&&L++),n.spotLightMatrix[_]=W.matrix,U.castShadow){let $=t.get(U);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=k,y++}_++}else if(U.isRectAreaLight){let z=e.get(U);z.color.copy(P).multiplyScalar(C),z.halfWidth.set(U.width*.5,0,0),z.halfHeight.set(0,U.height*.5,0),n.rectArea[b]=z,b++}else if(U.isPointLight){let z=e.get(U);if(z.color.copy(U.color).multiplyScalar(U.intensity),z.distance=U.distance,z.decay=U.decay,U.castShadow){let W=U.shadow,$=t.get(U);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,n.pointShadow[m]=$,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=U.shadow.matrix,S++}n.point[m]=z,m++}else if(U.isHemisphereLight){let z=e.get(U);z.skyColor.copy(U.color).multiplyScalar(C),z.groundColor.copy(U.groundColor).multiplyScalar(C),n.hemi[M]=z,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==b||I.hemiLength!==M||I.numSunShadows!==p||I.numDirectionalShadows!==E||I.numPointShadows!==S||I.numSpotShadows!==y||I.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=b,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+T-L,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=L,I.sunLength=f,I.directionalLength=g,I.pointLength=m,I.spotLength=_,I.rectAreaLength=b,I.hemiLength=M,I.numSunShadows=p,I.numDirectionalShadows=E,I.numPointShadows=S,I.numSpotShadows=y,I.numSpotMaps=T,n.version=BM++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let M=c[_];if(M.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(M.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function dm(i){let e=new kM(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function HM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new dm(i),e.set(s,[a])):r>=o.length?(a=new dm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var GM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VM=`uniform sampler2D shadow_pass;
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
}`,WM=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],XM=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],fm=new ke,fl=new G,Yd=new G;function qM(i,e,t){let n=new Qs,s=new fe,r=new fe,o=new vt,a=new $a,l=new Ja,c={},h=t.maxTextureSize,u={[sr]:Nn,[Nn]:sr,[gn]:gn},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:GM,fragmentShader:VM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Rt;p.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Mt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nl;let m=this.type;this.render=function(S,y,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===t0&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nl);let L=i.getRenderTarget(),I=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Nr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let U=m!==this.type;U&&y.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(C=>C.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,C=S.length;P<C;P++){let X=S[P],k=X.shadow;if(k===void 0){nt("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let z=k.getFrameExtents();s.multiply(z),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,k.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||U===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Lo){if(X.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new jn(s.x,s.y,{format:or,type:ci,minFilter:un,magFilter:un,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new Ls(s.x,s.y,Un),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=os,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=rn,k.map.depthTexture.magFilter=rn}else X.isPointLight?(k.map=new ml(s.x),k.map.depthTexture=new Da(s.x,Zi)):(k.map=new jn(s.x,s.y),k.map.depthTexture=new Ls(s.x,s.y,Zi)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=os,this.type===nl?(k.map.depthTexture.compareFunction=W?Od:Fd,k.map.depthTexture.minFilter=un,k.map.depthTexture.magFilter=un):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=rn,k.map.depthTexture.magFilter=rn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let $=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,T);let ce=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:T.layers;for(let Me=0;Me<$;Me++){let Ve=k.getCamera(Me);if(X.isPointLight){let ee=k.camera,ve=k.matrix,_e=X.distance||ee.far;_e!==ee.far&&(ee.far=_e,ee.updateProjectionMatrix()),fl.setFromMatrixPosition(X.matrixWorld),ee.position.copy(fl),Yd.copy(ee.position),Yd.add(WM[Me]),ee.up.copy(XM[Me]),ee.lookAt(Yd),ee.updateMatrixWorld(),ve.makeTranslation(-fl.x,-fl.y,-fl.z),fm.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),k._frustum.setFromProjectionMatrix(fm,ee.coordinateSystem,ee.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(k.map),i.clear());let ee=k.getViewport(Me);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),N.viewport(o)}n=k.getFrustum(Me),M(y,T,Ve,X,ce,this.type)}k.isPointLightShadow!==!0&&this.type===Lo&&_(k,T),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(L,I,F)};function _(S,y){let T=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new jn(s.x,s.y,{format:or,type:ci}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(y,null,T,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(y,null,T,f,x,null)}function b(S,y,T,L){let I=null,F=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)I=F;else if(I=T.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let N=I.uuid,U=y.uuid,P=c[N];P===void 0&&(P={},c[N]=P);let C=P[U];C===void 0&&(C=I.clone(),P[U]=C,y.addEventListener("dispose",E)),I=C}if(I.visible=y.visible,I.wireframe=y.wireframe,L===Lo?I.side=y.shadowSide!==null?y.shadowSide:y.side:I.side=y.shadowSide!==null?y.shadowSide:u[y.side],I.alphaMap=y.alphaMap,I.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,I.map=y.map,I.clipShadows=y.clipShadows,I.clippingPlanes=y.clippingPlanes,I.clipIntersection=y.clipIntersection,I.displacementMap=y.displacementMap,I.displacementScale=y.displacementScale,I.displacementBias=y.displacementBias,I.wireframeLinewidth=y.wireframeLinewidth,I.linewidth=y.linewidth,T.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let N=i.properties.get(I);N.light=T}return I}function M(S,y,T,L,I,F){if(S.visible===!1)return;if(S.layers.test(I)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===Lo)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let P=e.update(S),C=S.material;if(Array.isArray(C)){let X=P.groups;for(let k=0,z=X.length;k<z;k++){let W=X[k],$=C[W.materialIndex];if($&&$.visible){let ce=b(S,$,L,F);S.onBeforeShadow(i,S,y,T,P,ce,W),i.renderBufferDirect(T,null,P,ce,S,W),S.onAfterShadow(i,S,y,T,P,ce,W)}}}else if(C.visible){let X=b(S,C,L,F);S.onBeforeShadow(i,S,y,T,P,X,null),i.renderBufferDirect(T,null,P,X,S,null),S.onAfterShadow(i,S,y,T,P,X,null)}}let U=S.children;for(let P=0,C=U.length;P<C;P++)M(U[P],y,T,L,I,F)}function E(S){S.target.removeEventListener("dispose",E);for(let T in c){let L=c[T],I=S.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}}function YM(i,e){function t(){let D=!1,ie=new vt,de=null,pe=new vt(0,0,0,0);return{setMask:function(ye){de!==ye&&!D&&(i.colorMask(ye,ye,ye,ye),de=ye)},setLocked:function(ye){D=ye},setClear:function(ye,Ce,Je,me,dt){dt===!0&&(ye*=me,Ce*=me,Je*=me),ie.set(ye,Ce,Je,me),pe.equals(ie)===!1&&(i.clearColor(ye,Ce,Je,me),pe.copy(ie))},reset:function(){D=!1,de=null,pe.set(-1,0,0,0)}}}function n(){let D=!1,ie=!1,de=null,pe=null,ye=null;return{setReversed:function(Ce){if(ie!==Ce){let Je=e.get("EXT_clip_control");Ce?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),ie=Ce;let me=ye;ye=null,this.setClear(me)}},getReversed:function(){return ie},setTest:function(Ce){Ce?we(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(Ce){de!==Ce&&!D&&(i.depthMask(Ce),de=Ce)},setFunc:function(Ce){if(ie&&(Ce=U0[Ce]),pe!==Ce){switch(Ce){case vc:i.depthFunc(i.NEVER);break;case Mc:i.depthFunc(i.ALWAYS);break;case bc:i.depthFunc(i.LESS);break;case uo:i.depthFunc(i.LEQUAL);break;case wc:i.depthFunc(i.EQUAL);break;case Sc:i.depthFunc(i.GEQUAL);break;case Ec:i.depthFunc(i.GREATER);break;case Tc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=Ce}},setLocked:function(Ce){D=Ce},setClear:function(Ce){ye!==Ce&&(ye=Ce,ie&&(Ce=1-Ce),i.clearDepth(Ce))},reset:function(){D=!1,de=null,pe=null,ye=null,ie=!1}}}function s(){let D=!1,ie=null,de=null,pe=null,ye=null,Ce=null,Je=null,me=null,dt=null;return{setTest:function(qe){D||(qe?we(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(qe){ie!==qe&&!D&&(i.stencilMask(qe),ie=qe)},setFunc:function(qe,De,pt){(de!==qe||pe!==De||ye!==pt)&&(i.stencilFunc(qe,De,pt),de=qe,pe=De,ye=pt)},setOp:function(qe,De,pt){(Ce!==qe||Je!==De||me!==pt)&&(i.stencilOp(qe,De,pt),Ce=qe,Je=De,me=pt)},setLocked:function(qe){D=qe},setClear:function(qe){dt!==qe&&(i.clearStencil(qe),dt=qe)},reset:function(){D=!1,ie=null,de=null,pe=null,ye=null,Ce=null,Je=null,me=null,dt=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,b=null,M=null,E=null,S=null,y=null,T=new Ye(0,0,0),L=0,I=!1,F=null,N=null,U=null,P=null,C=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,z=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=z>=1):W.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=z>=2);let $=null,ce={},Me=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),ee=new vt().fromArray(Me),ve=new vt().fromArray(Ve);function _e(D,ie,de,pe){let ye=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(D,Ce),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<de;Je++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(ie+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return Ce}let Ue={};Ue[i.TEXTURE_2D]=_e(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=_e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[i.TEXTURE_2D_ARRAY]=_e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=_e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),we(i.DEPTH_TEST),o.setFunc(uo),Te(!1),Qe(xd),we(i.CULL_FACE),be(Nr);function we(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function ze(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ft(D,ie){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ie&&d[i.READ_FRAMEBUFFER]===ie?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ie),d[i.DRAW_FRAMEBUFFER]=ie,d[i.READ_FRAMEBUFFER]=ie,!0):d[D]===ie?!1:(i.bindFramebuffer(D,ie),d[D]=ie,!0)}function $e(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function je(D,ie){let de=p,pe=!1;if(D){de=f.get(ie),de===void 0&&(de=[],f.set(ie,de));let ye=D.textures;if(de.length!==ye.length||de[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,Je=ye.length;Ce<Je;Ce++)de[Ce]=i.COLOR_ATTACHMENT0+Ce;de.length=ye.length,pe=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,pe=!0);pe&&i.drawBuffers(de)}function ft(D){return x!==D?(i.useProgram(D),x=D,!0):!1}let he={[Ur]:i.FUNC_ADD,[i0]:i.FUNC_SUBTRACT,[s0]:i.FUNC_REVERSE_SUBTRACT};he[r0]=i.MIN,he[o0]=i.MAX;let Se={[a0]:i.ZERO,[l0]:i.ONE,[c0]:i.SRC_COLOR,[yd]:i.SRC_ALPHA,[m0]:i.SRC_ALPHA_SATURATE,[f0]:i.DST_COLOR,[u0]:i.DST_ALPHA,[h0]:i.ONE_MINUS_SRC_COLOR,[vd]:i.ONE_MINUS_SRC_ALPHA,[p0]:i.ONE_MINUS_DST_COLOR,[d0]:i.ONE_MINUS_DST_ALPHA,[g0]:i.CONSTANT_COLOR,[x0]:i.ONE_MINUS_CONSTANT_COLOR,[_0]:i.CONSTANT_ALPHA,[y0]:i.ONE_MINUS_CONSTANT_ALPHA};function be(D,ie,de,pe,ye,Ce,Je,me,dt,qe){if(D===Nr){g===!0&&(ze(i.BLEND),g=!1);return}if(g===!1&&(we(i.BLEND),g=!0),D!==n0){if(D!==m||qe!==I){if((_!==Ur||E!==Ur)&&(i.blendEquation(i.FUNC_ADD),_=Ur,E=Ur),qe)switch(D){case Po:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yi:i.blendFunc(i.ONE,i.ONE);break;case _d:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case il:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",D);break}else switch(D){case Po:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _d:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case il:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",D);break}b=null,M=null,S=null,y=null,T.set(0,0,0),L=0,m=D,I=qe}return}ye=ye||ie,Ce=Ce||de,Je=Je||pe,(ie!==_||ye!==E)&&(i.blendEquationSeparate(he[ie],he[ye]),_=ie,E=ye),(de!==b||pe!==M||Ce!==S||Je!==y)&&(i.blendFuncSeparate(Se[de],Se[pe],Se[Ce],Se[Je]),b=de,M=pe,S=Ce,y=Je),(me.equals(T)===!1||dt!==L)&&(i.blendColor(me.r,me.g,me.b,dt),T.copy(me),L=dt),m=D,I=!1}function xe(D,ie){D.side===gn?ze(i.CULL_FACE):we(i.CULL_FACE);let de=D.side===Nn;ie&&(de=!de),Te(de),D.blending===Po&&D.transparent===!1?be(Nr):be(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let pe=D.stencilWrite;a.setTest(pe),pe&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ht(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(D){F!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),F=D)}function Qe(D){D!==Qp?(we(i.CULL_FACE),D!==N&&(D===xd?i.cullFace(i.BACK):D===e0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),N=D}function Pe(D){D!==U&&(k&&i.lineWidth(D),U=D)}function ht(D,ie,de){D?(we(i.POLYGON_OFFSET_FILL),(P!==ie||C!==de)&&(P=ie,C=de,o.getReversed()&&(ie=-ie,de=-de),i.polygonOffset(ie,de))):ze(i.POLYGON_OFFSET_FILL)}function ot(D){D?we(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function It(D){D===void 0&&(D=i.TEXTURE0+X-1),$!==D&&(i.activeTexture(D),$=D)}function q(D,ie,de){de===void 0&&($===null?de=i.TEXTURE0+X-1:de=$);let pe=ce[de];pe===void 0&&(pe={type:void 0,texture:void 0},ce[de]=pe),(pe.type!==D||pe.texture!==ie)&&($!==de&&(i.activeTexture(de),$=de),i.bindTexture(D,ie||Ue[D]),pe.type=D,pe.texture=ie)}function qt(){let D=ce[$];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ut(){try{i.compressedTexImage2D(...arguments)}catch(D){st("WebGLState:",D)}}function zt(){try{i.compressedTexImage3D(...arguments)}catch(D){st("WebGLState:",D)}}function Ee(){try{i.texSubImage2D(...arguments)}catch(D){st("WebGLState:",D)}}function Ot(){try{i.texSubImage3D(...arguments)}catch(D){st("WebGLState:",D)}}function O(){try{i.compressedTexSubImage2D(...arguments)}catch(D){st("WebGLState:",D)}}function B(){try{i.compressedTexSubImage3D(...arguments)}catch(D){st("WebGLState:",D)}}function w(){try{i.texStorage2D(...arguments)}catch(D){st("WebGLState:",D)}}function v(){try{i.texStorage3D(...arguments)}catch(D){st("WebGLState:",D)}}function R(){try{i.texImage2D(...arguments)}catch(D){st("WebGLState:",D)}}function V(){try{i.texImage3D(...arguments)}catch(D){st("WebGLState:",D)}}function H(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function j(D,ie){u[D]!==ie&&(i.pixelStorei(D,ie),u[D]=ie)}function ne(D){ee.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ee.copy(D))}function Z(D){ve.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ve.copy(D))}function J(D,ie){let de=c.get(ie);de===void 0&&(de=new WeakMap,c.set(ie,de));let pe=de.get(D);pe===void 0&&(pe=i.getUniformBlockIndex(ie,D.name),i.uniformBlockBinding(ie,pe,pe),de.set(D,pe))}function oe(D,ie,de){let ye=c.get(ie).get(D);l[ye]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,de),l[ye]=de)}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,ce={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,b=null,M=null,E=null,S=null,y=null,T=new Ye(0,0,0),L=0,I=!1,F=null,N=null,U=null,P=null,C=null,ee.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:we,disable:ze,bindFramebuffer:Ft,getBoundFramebuffer:$e,drawBuffers:je,useProgram:ft,setBlending:be,setMaterial:xe,setFlipSided:Te,setCullFace:Qe,setLineWidth:Pe,setPolygonOffset:ht,setScissorTest:ot,activeTexture:It,bindTexture:q,unbindTexture:qt,compressedTexImage2D:ut,compressedTexImage3D:zt,texImage2D:R,texImage3D:V,pixelStorei:j,getParameter:H,updateUBOMapping:J,uniformBlockBinding:oe,texStorage2D:w,texStorage3D:v,texSubImage2D:Ee,texSubImage3D:Ot,compressedTexSubImage2D:O,compressedTexSubImage3D:B,scissor:ne,viewport:Z,reset:ae}}function ZM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(w=>p.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,v){return g?new OffscreenCanvas(w,v):Ma("canvas")}function _(w,v,R){let V=1,H=B(w);if((H.width>R||H.height>R)&&(V=R/Math.max(H.width,H.height)),V<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let j=Math.floor(V*H.width),ne=Math.floor(V*H.height);d===void 0&&(d=m(j,ne));let Z=v?m(j,ne):d;return Z.width=j,Z.height=ne,Z.getContext("2d").drawImage(w,0,0,j,ne),nt("WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+j+"x"+ne+")."),Z}else return"data"in w&&nt("WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),w;return w}function b(w){return w.type===Un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function M(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,v,R,V,H,j=!1){if(w!==null){if(i[w]!==void 0)return i[w];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ne;V&&(ne=e.get("EXT_texture_norm16"),ne||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===i.RED&&(R===i.FLOAT&&(Z=i.R32F),R===i.HALF_FLOAT&&(Z=i.R16F),R===i.UNSIGNED_BYTE&&(Z=i.R8),R===i.UNSIGNED_SHORT&&ne&&(Z=ne.R16_EXT),R===i.SHORT&&ne&&(Z=ne.R16_SNORM_EXT)),v===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(Z=i.R8UI),R===i.UNSIGNED_SHORT&&(Z=i.R16UI),R===i.UNSIGNED_INT&&(Z=i.R32UI),R===i.BYTE&&(Z=i.R8I),R===i.SHORT&&(Z=i.R16I),R===i.INT&&(Z=i.R32I)),v===i.RG&&(R===i.FLOAT&&(Z=i.RG32F),R===i.HALF_FLOAT&&(Z=i.RG16F),R===i.UNSIGNED_BYTE&&(Z=i.RG8),R===i.UNSIGNED_SHORT&&ne&&(Z=ne.RG16_EXT),R===i.SHORT&&ne&&(Z=ne.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(Z=i.RG8UI),R===i.UNSIGNED_SHORT&&(Z=i.RG16UI),R===i.UNSIGNED_INT&&(Z=i.RG32UI),R===i.BYTE&&(Z=i.RG8I),R===i.SHORT&&(Z=i.RG16I),R===i.INT&&(Z=i.RG32I)),v===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),R===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),R===i.UNSIGNED_INT&&(Z=i.RGB32UI),R===i.BYTE&&(Z=i.RGB8I),R===i.SHORT&&(Z=i.RGB16I),R===i.INT&&(Z=i.RGB32I)),v===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),R===i.UNSIGNED_INT&&(Z=i.RGBA32UI),R===i.BYTE&&(Z=i.RGBA8I),R===i.SHORT&&(Z=i.RGBA16I),R===i.INT&&(Z=i.RGBA32I)),v===i.RGB&&(R===i.UNSIGNED_SHORT&&ne&&(Z=ne.RGB16_EXT),R===i.SHORT&&ne&&(Z=ne.RGB16_SNORM_EXT),R===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),R===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),v===i.RGBA){let J=j?va:At.getTransfer(H);R===i.FLOAT&&(Z=i.RGBA32F),R===i.HALF_FLOAT&&(Z=i.RGBA16F),R===i.UNSIGNED_BYTE&&(Z=J===kt?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT&&ne&&(Z=ne.RGBA16_EXT),R===i.SHORT&&ne&&(Z=ne.RGBA16_SNORM_EXT),R===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(w,v){let R;return w?v===null||v===Zi||v===Fr?R=i.DEPTH24_STENCIL8:v===Un?R=i.DEPTH32F_STENCIL8:v===Do&&(R=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Zi||v===Fr?R=i.DEPTH_COMPONENT24:v===Un?R=i.DEPTH_COMPONENT32F:v===Do&&(R=i.DEPTH_COMPONENT16),R}function T(w,v){return b(w)===!0||w.isFramebufferTexture&&w.minFilter!==rn&&w.minFilter!==un?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function L(w){let v=new WeakRef(w);n.get(w).__ref=v,p.add(v),x.register(w,v,v)}function I(w){let v=n.get(w).__ref;v!==void 0&&(p.delete(v),x.unregister(v))}function F(w){U(w.target)}function N(w){P(w.target)}function U(w){w.removeEventListener("dispose",F),I(w),X(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function P(w){w.removeEventListener("dispose",N),I(w),z(w)}function C(){for(let w of p){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?P(v):U(v))}p.clear(),u.clear()}function X(w){let v=n.get(w);if(v.__webglInit===void 0)return;let R=w.source,V=f.get(R);if(V){let H=V[v.__cacheKey];H.usedTimes--,H.usedTimes===0&&k(w),Object.keys(V).length===0&&f.delete(R)}n.remove(w)}function k(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let R=w.source,V=f.get(R);delete V[v.__cacheKey],o.memory.textures--}function z(w){let v=n.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let R=w.depthTexture;if(R&&R.renderTarget===w&&U(R),w.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(v.__webglFramebuffer[H]))for(let j=0;j<v.__webglFramebuffer[H].length;j++)i.deleteFramebuffer(v.__webglFramebuffer[H][j]);else i.deleteFramebuffer(v.__webglFramebuffer[H]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[H])}else{if(Array.isArray(v.__webglFramebuffer))for(let H=0;H<v.__webglFramebuffer.length;H++)i.deleteFramebuffer(v.__webglFramebuffer[H]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let H=0;H<v.__webglColorRenderbuffer.length;H++)v.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[H]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let V=w.textures;for(let H=0,j=V.length;H<j;H++){let ne=n.get(V[H]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(V[H])}n.remove(w)}let W=0;function $(){W=0}function ce(){return W}function Me(w){W=w}function Ve(){let w=W;return w>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,w}function ee(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function ve(w,v){let R=n.get(w);if(w.isVideoTexture&&Ot(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&R.__version!==w.version){let V=w.image;if(V===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{be(R,w,v);return}}else w.isExternalTexture&&(R.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+v)}function _e(w,v){let R=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&R.__version!==w.version){be(R,w,v);return}else w.isExternalTexture&&(R.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+v)}function Ue(w,v){let R=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&R.__version!==w.version){be(R,w,v);return}t.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+v)}function we(w,v){let R=n.get(w);if(w.version>0&&R.__version!==w.version){xe(R,w,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+v)}let ze={[js]:i.REPEAT,[ss]:i.CLAMP_TO_EDGE,[Ac]:i.MIRRORED_REPEAT},Ft={[rn]:i.NEAREST,[jc]:i.NEAREST_MIPMAP_NEAREST,[Cd]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[w0]:i.LINEAR_MIPMAP_NEAREST,[Us]:i.LINEAR_MIPMAP_LINEAR},$e={[A0]:i.NEVER,[Bd]:i.ALWAYS,[R0]:i.LESS,[Fd]:i.LEQUAL,[C0]:i.EQUAL,[Od]:i.GEQUAL,[I0]:i.GREATER,[L0]:i.NOTEQUAL};function je(w,v){let R=v.magFilter,V=v.minFilter;if(v.type===Un&&v.format!==os&&v.format!==us&&e.has("OES_texture_float_linear")===!1&&((R!==rn||V!==rn&&V!==jc)&&rs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),R=rn,V=V!==rn&&V!==un&&v.mipmaps.length>0?jc:rn),i.texParameteri(w,i.TEXTURE_WRAP_S,ze[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ze[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ze[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Ft[R]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Ft[V]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,$e[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===rn||v.minFilter!==Cd&&v.minFilter!==Us||v.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ft(w,v){let R=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",F),L(v));let V=v.source,H=f.get(V);H===void 0&&(H={},f.set(V,H));let j=ee(v);if(j!==w.__cacheKey){H[j]===void 0&&(H[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,R=!0),H[j].usedTimes++;let ne=H[w.__cacheKey];ne!==void 0&&(H[w.__cacheKey].usedTimes--,ne.usedTimes===0&&k(v)),w.__cacheKey=j,w.__webglTexture=H[j].texture}return R}function he(w,v,R){return Math.floor(Math.floor(w/R)/v)}function Se(w,v,R,V){let j=w.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,R,V,v.data);else{j.sort((ae,D)=>ae.start-D.start);let ne=0;for(let ae=1;ae<j.length;ae++){let D=j[ne],ie=j[ae],de=D.start+D.count,pe=he(ie.start,v.width,4),ye=he(D.start,v.width,4);ie.start<=de+1&&pe===ye&&he(ie.start+ie.count-1,v.width,4)===pe?D.count=Math.max(D.count,ie.start+ie.count-D.start):(++ne,j[ne]=ie)}j.length=ne+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let ae=0,D=j.length;ae<D;ae++){let ie=j[ae],de=Math.floor(ie.start/4),pe=Math.ceil(ie.count/4),ye=de%v.width,Ce=Math.floor(de/v.width),Je=pe,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,ye,Ce,Je,me,R,V,v.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function be(w,v,R){let V=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(V=i.TEXTURE_3D);let H=ft(w,v),j=v.source;t.bindTexture(V,w.__webglTexture,i.TEXTURE0+R);let ne=n.get(j);if(j.version!==ne.__version||H===!0){if(t.activeTexture(i.TEXTURE0+R),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let me=At.getPrimaries(At.workingColorSpace),dt=v.colorSpace===Fs?null:At.getPrimaries(v.colorSpace),qe=v.colorSpace===Fs||me===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let J=_(v.image,!1,s.maxTextureSize);J=O(v,J);let oe=r.convert(v.format,v.colorSpace),ae=r.convert(v.type),D=S(v.internalFormat,oe,ae,v.normalized,v.colorSpace,v.isVideoTexture);je(V,v);let ie,de=v.mipmaps,pe=v.isVideoTexture!==!0,ye=ne.__version===void 0||H===!0,Ce=j.dataReady,Je=T(v,J);if(v.isDepthTexture)D=y(v.format===us,v.type),ye&&(pe?t.texStorage2D(i.TEXTURE_2D,1,D,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,D,J.width,J.height,0,oe,ae,null));else if(v.isDataTexture)if(de.length>0){pe&&ye&&t.texStorage2D(i.TEXTURE_2D,Je,D,de[0].width,de[0].height);for(let me=0,dt=de.length;me<dt;me++)ie=de[me],pe?Ce&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ie.width,ie.height,oe,ae,ie.data):t.texImage2D(i.TEXTURE_2D,me,D,ie.width,ie.height,0,oe,ae,ie.data);v.generateMipmaps=!1}else pe?(ye&&t.texStorage2D(i.TEXTURE_2D,Je,D,J.width,J.height),Ce&&Se(v,J,oe,ae)):t.texImage2D(i.TEXTURE_2D,0,D,J.width,J.height,0,oe,ae,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){pe&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,D,de[0].width,de[0].height,J.depth);for(let me=0,dt=de.length;me<dt;me++)if(ie=de[me],v.format!==yi)if(oe!==null)if(pe){if(Ce)if(v.layerUpdates.size>0){let qe=Xd(ie.width,ie.height,v.format,v.type);for(let De of v.layerUpdates){let pt=ie.data.subarray(De*qe/ie.data.BYTES_PER_ELEMENT,(De+1)*qe/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,De,ie.width,ie.height,1,oe,pt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ie.width,ie.height,J.depth,oe,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,D,ie.width,ie.height,J.depth,0,ie.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ie.width,ie.height,J.depth,oe,ae,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,D,ie.width,ie.height,J.depth,0,oe,ae,ie.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{pe&&ye&&t.texStorage2D(i.TEXTURE_2D,Je,D,de[0].width,de[0].height);for(let me=0,dt=de.length;me<dt;me++)ie=de[me],v.format!==yi?oe!==null?pe?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,ie.width,ie.height,oe,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,me,D,ie.width,ie.height,0,ie.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Ce&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ie.width,ie.height,oe,ae,ie.data):t.texImage2D(i.TEXTURE_2D,me,D,ie.width,ie.height,0,oe,ae,ie.data)}else if(v.isDataArrayTexture)if(pe){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,D,J.width,J.height,J.depth),Ce)if(v.layerUpdates.size>0){let me=Xd(J.width,J.height,v.format,v.type);for(let dt of v.layerUpdates){let qe=J.data.subarray(dt*me/J.data.BYTES_PER_ELEMENT,(dt+1)*me/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,dt,J.width,J.height,1,oe,ae,qe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,oe,ae,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,J.width,J.height,J.depth,0,oe,ae,J.data);else if(v.isData3DTexture)pe?(ye&&t.texStorage3D(i.TEXTURE_3D,Je,D,J.width,J.height,J.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,oe,ae,J.data)):t.texImage3D(i.TEXTURE_3D,0,D,J.width,J.height,J.depth,0,oe,ae,J.data);else if(v.isFramebufferTexture){if(ye)if(pe)t.texStorage2D(i.TEXTURE_2D,Je,D,J.width,J.height);else{let me=J.width,dt=J.height;for(let qe=0;qe<Je;qe++)t.texImage2D(i.TEXTURE_2D,qe,D,me,dt,0,oe,ae,null),me>>=1,dt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let me=i.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==me){me.appendChild(J),u.add(v),me.onpaint=pt=>{let vn=pt.changedElements;for(let Oi of u)vn.includes(Oi.image)&&(Oi.needsUpdate=!0)},me.requestPaint();return}let dt;try{dt=me.getElementImageDefaultSize(J)}catch(pt){if(pt.name!=="InvalidStateError")throw pt;me.requestPaint();return}let qe=Math.ceil(dt.width),De=Math.ceil(dt.height);if(qe===0||De===0)return;(ye||w.__width!==qe||w.__height!==De)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,qe,De,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=qe,w.__height=De),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:qe,height:De}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(pe&&ye){let me=B(de[0]);t.texStorage2D(i.TEXTURE_2D,Je,D,me.width,me.height)}for(let me=0,dt=de.length;me<dt;me++)ie=de[me],pe?Ce&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,oe,ae,ie):t.texImage2D(i.TEXTURE_2D,me,D,oe,ae,ie);v.generateMipmaps=!1}else if(pe){if(ye){let me=B(J);t.texStorage2D(i.TEXTURE_2D,Je,D,me.width,me.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,ae,J)}else t.texImage2D(i.TEXTURE_2D,0,D,oe,ae,J);b(v)&&v.mipmapsAutoUpdate===!0&&M(V),ne.__version=j.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function xe(w,v,R){if(v.image.length!==6)return;let V=ft(w,v),H=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+R);let j=n.get(H);if(H.version!==j.__version||V===!0){t.activeTexture(i.TEXTURE0+R);let ne=At.getPrimaries(At.workingColorSpace),Z=v.colorSpace===Fs?null:At.getPrimaries(v.colorSpace),J=v.colorSpace===Fs||ne===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let oe=v.isCompressedTexture||v.image[0].isCompressedTexture,ae=v.image[0]&&v.image[0].isDataTexture,D=[];for(let De=0;De<6;De++)!oe&&!ae?D[De]=_(v.image[De],!0,s.maxCubemapSize):D[De]=ae?v.image[De].image:v.image[De],D[De]=O(v,D[De]);let ie=D[0],de=r.convert(v.format,v.colorSpace),pe=r.convert(v.type),ye=S(v.internalFormat,de,pe,v.normalized,v.colorSpace),Ce=v.isVideoTexture!==!0,Je=j.__version===void 0||V===!0,me=H.dataReady,dt=T(v,ie);je(i.TEXTURE_CUBE_MAP,v);let qe;if(v.isDepthTexture){if(ye=y(v.format===us,v.type),Je)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,ie.width,ie.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,ye,ie.width,ie.height,0,de,pe,null)}else if(oe){Ce&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,dt,ye,ie.width,ie.height);for(let De=0;De<6;De++){qe=D[De].mipmaps;for(let pt=0;pt<qe.length;pt++){let vn=qe[pt];v.format!==yi?de!==null?Ce?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt,0,0,vn.width,vn.height,de,vn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt,ye,vn.width,vn.height,0,vn.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt,0,0,vn.width,vn.height,de,pe,vn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt,ye,vn.width,vn.height,0,de,pe,vn.data)}}}else{if(qe=v.mipmaps,Ce&&Je){qe.length>0&&dt++;let De=B(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,dt,ye,De.width,De.height)}for(let De=0;De<6;De++)if(ae){Ce?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,D[De].width,D[De].height,de,pe,D[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,ye,D[De].width,D[De].height,0,de,pe,D[De].data);for(let pt=0;pt<qe.length;pt++){let Oi=qe[pt].image[De].image;Ce?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt+1,0,0,Oi.width,Oi.height,de,pe,Oi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt+1,ye,Oi.width,Oi.height,0,de,pe,Oi.data)}}else{Ce?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,de,pe,D[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,ye,de,pe,D[De]);for(let pt=0;pt<qe.length;pt++){let vn=qe[pt];Ce?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt+1,0,0,de,pe,vn.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt+1,ye,de,pe,vn.image[De])}}}b(v)&&v.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),j.__version=H.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Te(w,v,R,V,H,j){let ne=r.convert(R.format,R.colorSpace),Z=r.convert(R.type),J=S(R.internalFormat,ne,Z,R.normalized,R.colorSpace),oe=n.get(v),ae=n.get(R);if(ae.__renderTarget=v,!oe.__hasExternalTextures){let D=Math.max(1,v.width>>j),ie=Math.max(1,v.height>>j);H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?t.texImage3D(H,j,J,D,ie,v.depth,0,ne,Z,null):t.texImage2D(H,j,J,D,ie,0,ne,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Ee(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,H,ae.__webglTexture,0,zt(v)):(H===i.TEXTURE_2D||H>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,H,ae.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(w,v,R){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){let V=v.depthTexture,H=V&&V.isDepthTexture?V.type:null,j=y(v.stencilBuffer,H),ne=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ee(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(v),j,v.width,v.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(v),j,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,j,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,w)}else{let V=v.textures;for(let H=0;H<V.length;H++){let j=V[H],ne=r.convert(j.format,j.colorSpace),Z=r.convert(j.type),J=S(j.internalFormat,ne,Z,j.normalized,j.colorSpace);Ee(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(v),J,v.width,v.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(v),J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(w,v,R){let V=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let H=n.get(v.depthTexture);H.__renderTarget=v;let j=V?v.depthTexture.image[0]:v.depthTexture.image;(!H.__webglTexture||j.width!==v.width||j.height!==v.height)&&(j.width=v.width,j.height=v.height,v.depthTexture.needsUpdate=!0),V?we(v.depthTexture,0):ve(v.depthTexture,0);let ne=H.__webglTexture,Z=zt(v),J=V?i.TEXTURE_CUBE_MAP_POSITIVE_X+R:i.TEXTURE_2D,oe=v.depthTexture.format===us?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===os)Ee(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,J,ne,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,oe,J,ne,0);else if(v.depthTexture.format===us)Ee(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,J,ne,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,oe,J,ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(w){let v=n.get(w),R=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let V=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),V){let H=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,V.removeEventListener("dispose",H)};V.addEventListener("dispose",H),v.__depthDisposeCallback=H}v.__boundDepthTexture=V}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(R)for(let V=0;V<6;V++)Pe(v.__webglFramebuffer[V],w,V);else w.texture.mipmaps.length>0?Pe(v.__webglFramebuffer[0],w,0):Pe(v.__webglFramebuffer,w,0);else if(R){v.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[V]),v.__webglDepthbuffer[V]===void 0)v.__webglDepthbuffer[V]=i.createRenderbuffer(),Qe(v.__webglDepthbuffer[V],w,!1);else{let H=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,j)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Qe(v.__webglDepthbuffer,w,!1);else{let H=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,j)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(w,v,R){let V=n.get(w);v!==void 0&&Te(V.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&ht(w)}function It(w){let v=w.texture,R=n.get(w),V=n.get(v);w.addEventListener("dispose",N),L(w);let H=w.textures,j=w.isWebGLCubeRenderTarget===!0,ne=H.length>1;if(ne||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=v.version,o.memory.textures++),j){R.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){R.__webglFramebuffer[Z]=[];for(let J=0;J<v.mipmaps.length;J++)R.__webglFramebuffer[Z][J]=i.createFramebuffer()}else R.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(v.mipmaps.length>0){R.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)R.__webglFramebuffer[Z]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(ne)for(let Z=0,J=H.length;Z<J;Z++){let oe=n.get(H[Z]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&Ee(w)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let Z=0;Z<H.length;Z++){let J=H[Z];R.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[Z]);let oe=r.convert(J.format,J.colorSpace),ae=r.convert(J.type),D=S(J.internalFormat,oe,ae,J.normalized,J.colorSpace,w.isXRRenderTarget===!0),ie=zt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,D,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,R.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(R.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),je(i.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)Te(R.__webglFramebuffer[Z][J],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else Te(R.__webglFramebuffer[Z],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);b(v)?M(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ne){for(let Z=0,J=H.length;Z<J;Z++){let oe=H[Z],ae=n.get(oe),D=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(D=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,ae.__webglTexture),je(D,oe),Te(R.__webglFramebuffer,w,oe,i.COLOR_ATTACHMENT0+Z,D,0),b(oe)&&M(D)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Z=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,V.__webglTexture),je(Z,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)Te(R.__webglFramebuffer[J],w,v,i.COLOR_ATTACHMENT0,Z,J);else Te(R.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,Z,0);b(v)?M(Z):v.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&ht(w)}function q(w){let v=w.textures;for(let R=0,V=v.length;R<V;R++){let H=v[R];if(b(H)&&H.mipmapsAutoUpdate===!0){let j=E(w),ne=n.get(H).__webglTexture;t.bindTexture(j,ne),M(j),t.unbindTexture()}}}let qt=[];function ut(w){if(w.samples>0){if(Ee(w)===!1){let v=w.textures,R=w.width,V=w.height,H=i.COLOR_BUFFER_BIT,j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=n.get(w),Z=v.length>1;if(Z)for(let oe=0;oe<v.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let oe=0;oe<v.length;oe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(H|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(H|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ne.__webglColorRenderbuffer[oe]);let ae=n.get(v[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,R,V,0,0,R,V,H,i.NEAREST),l===!0&&(qt.length=0,qt.push(i.COLOR_ATTACHMENT0+oe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&qt.push(j),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let oe=0;oe<v.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,ne.__webglColorRenderbuffer[oe]);let ae=n.get(v[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function zt(w){return Math.min(s.maxSamples,w.samples)}function Ee(w){let v=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ot(w){let v=o.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function O(w,v){let R=w.colorSpace,V=w.format,H=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||R!==Rr&&R!==Fs&&(At.getTransfer(R)===kt?(V!==yi||H!==li)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",R)),v}function B(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=$,this.getTextureUnits=ce,this.setTextureUnits=Me,this.setTexture2D=ve,this.setTexture2DArray=_e,this.setTexture3D=Ue,this.setTextureCube=we,this.rebindTextures=ot,this.setupRenderTarget=It,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Ee,this.dispose=C}function $M(i,e){function t(n,s=Fs){let r,o=At.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===eh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===th)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Id)return i.BYTE;if(n===Ld)return i.SHORT;if(n===Do)return i.UNSIGNED_SHORT;if(n===Qc)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===ci)return i.HALF_FLOAT;if(n===Nd)return i.ALPHA;if(n===Ud)return i.RGB;if(n===yi)return i.RGBA;if(n===os)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===nh)return i.RED;if(n===ih)return i.RED_INTEGER;if(n===or)return i.RG;if(n===sh)return i.RG_INTEGER;if(n===rh)return i.RGBA_INTEGER;if(n===ol||n===al||n===ll||n===cl)if(o===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ol)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===al)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oh||n===ah||n===lh||n===ch)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ch)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hh||n===uh||n===dh||n===fh||n===ph||n===hl||n===mh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hh||n===uh)return o===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fh)return r.COMPRESSED_R11_EAC;if(n===ph)return r.COMPRESSED_SIGNED_R11_EAC;if(n===hl)return r.COMPRESSED_RG11_EAC;if(n===mh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gh||n===xh||n===_h||n===yh||n===vh||n===Mh||n===bh||n===wh||n===Sh||n===Eh||n===Th||n===Ah||n===Rh||n===Ch)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_h)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Th)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ah)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ch)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ih||n===Lh||n===Ph)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ih)return o===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dh||n===Nh||n===ul||n===Uh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var JM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,KM=`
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

}`,tf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gn({vertexShader:JM,fragmentShader:KM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nf=class extends as{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new tf,m={},_=t.getContextAttributes(),b=null,M=null,E=[],S=[],y=new fe,T=null,L=null,I=new Hn;I.viewport=new vt;let F=new Hn;F.viewport=new vt;let N=[I,F],U=new Jc,P=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ve=E[ee];return ve===void 0&&(ve=new go,E[ee]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ee){let ve=E[ee];return ve===void 0&&(ve=new go,E[ee]=ve),ve.getGripSpace()},this.getHand=function(ee){let ve=E[ee];return ve===void 0&&(ve=new go,E[ee]=ve),ve.getHandSpace()};function X(ee){let ve=S.indexOf(ee.inputSource);if(ve===-1)return;let _e=E[ve];_e!==void 0&&(_e.update(ee.inputSource,ee.frame,c||o),_e.dispatchEvent({type:ee.type,data:ee.inputSource}))}function k(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",z);for(let ee=0;ee<E.length;ee++){let ve=S[ee];ve!==null&&(S[ee]=null,E[ee].disconnect(ve))}P=null,C=null,g.reset();for(let ee in m)delete m[ee];if(e.setRenderTarget(b),f=null,d=null,u=null,s=null,M=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(y.width,y.height,!1),L!==null){let ee=L.camera;ee.fov=L.fov,ee.zoom=L.zoom,ee.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",k),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Ue=null,we=null;_.depth&&(we=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=_.stencil?us:os,Ue=_.stencil?Fr:Zi);let ze={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ze),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new jn(d.textureWidth,d.textureHeight,{format:yi,type:li,depthTexture:new Ls(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _e={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new jn(f.framebufferWidth,f.framebufferHeight,{format:yi,type:li,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(ee){for(let ve=0;ve<ee.removed.length;ve++){let _e=ee.removed[ve],Ue=S.indexOf(_e);Ue>=0&&(S[Ue]=null,E[Ue].disconnect(_e))}for(let ve=0;ve<ee.added.length;ve++){let _e=ee.added[ve],Ue=S.indexOf(_e);if(Ue===-1){for(let ze=0;ze<E.length;ze++)if(ze>=S.length){S.push(_e),Ue=ze;break}else if(S[ze]===null){S[ze]=_e,Ue=ze;break}if(Ue===-1)break}let we=E[Ue];we&&we.connect(_e)}}function W(ee,ve){ve===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ve.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let ve=ee.near,_e=ee.far;g.texture!==null&&(g.depthNear>0&&(ve=g.depthNear),g.depthFar>0&&(_e=g.depthFar)),U.near=F.near=I.near=ve,U.far=F.far=I.far=_e,(P!==U.near||C!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),P=U.near,C=U.far),U.layers.mask=ee.layers.mask|6,I.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;let Ue=ee.parent,we=U.cameras;W(U,Ue);for(let ze=0;ze<we.length;ze++)W(we[ze],Ue);U.projectionMatrix.copy(I.projectionMatrix),U.projectionMatrixInverse.copy(I.projectionMatrixInverse),L===null&&ee.isPerspectiveCamera&&(L={camera:ee,fov:ee.fov,zoom:ee.zoom}),$(ee,U,Ue)};function $(ee,ve,_e){_e===null?ee.matrix.copy(ve.matrixWorld):(ee.matrix.copy(_e.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ve.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ve.projectionMatrix),ee.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Cc*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(ee){return m[ee]};let ce=null;function Me(ee,ve){if(h=ve.getViewerPose(c||o),p=ve,h!==null){let _e=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ue=!1;_e.length!==U.cameras.length&&(U.cameras.length=0,Ue=!0);for(let $e=0;$e<_e.length;$e++){let je=_e[$e],ft=null;if(f!==null)ft=f.getViewport(je);else{let Se=u.getViewSubImage(d,je);ft=Se.viewport,$e===0&&(e.setRenderTargetTextures(M,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(M))}let he=N[$e];he===void 0&&(he=new Hn,he.layers.enable($e),he.viewport=new vt,N[$e]=he),he.matrix.fromArray(je.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(je.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(ft.x,ft.y,ft.width,ft.height),$e===0&&(U.matrix.copy(he.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ue===!0&&U.cameras.push(he)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let $e=u.getDepthInformation(_e[0]);$e&&$e.isValid&&$e.texture&&g.init($e,s.renderState)}if(we&&we.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let $e=0;$e<_e.length;$e++){let je=_e[$e].camera;if(je){let ft=m[je];ft||(ft=new Na,m[je]=ft);let he=u.getCameraImage(je);ft.sourceTexture=he}}}}for(let _e=0;_e<E.length;_e++){let Ue=S[_e],we=E[_e];Ue!==null&&we!==void 0&&we.update(Ue,ve,c||o)}ce&&ce(ee,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),p=null}let Ve=new pm;Ve.setAnimationLoop(Me),this.setAnimationLoop=function(ee){ce=ee},this.dispose=function(){}}},jM=new ke,Sm=new lt;Sm.set(-1,0,0,0,1,0,0,0,1);function QM(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Gd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,b,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Nn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Nn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),b=_.envMap,M=_.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(jM.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Sm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Nn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function eb(i,e,t,n){let s={},r={};function o(_,b){let M=b.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,b){let M=s[_.id];M===void 0&&(p(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",g));let E=b.program;n.updateUBOMapping(_,E);let S=e.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let b=i.createBuffer(),M=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(_){let b=s[_.id],M=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,y=M.length;S<y;S++){let T=M[S];if(Array.isArray(T))for(let L=0,I=T.length;L<I;L++)h(T[L],S,L,E);else h(T,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,b,M,E){if(d(_,b,M,E)===!0){let S=_.__offset,y=_.value;if(Array.isArray(y)){let T=0;for(let L=0;L<y.length;L++){let I=y[L],F=x(I,!0);u(I,_.__data,T),T+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function u(_,b,M){typeof _=="number"||typeof _=="boolean"?b[M]=_:_.isMatrix3?(b[M]=_.elements[0],b[M+1]=_.elements[1],b[M+2]=_.elements[2],b[M+3]=0,b[M+4]=_.elements[3],b[M+5]=_.elements[4],b[M+6]=_.elements[5],b[M+7]=0,b[M+8]=_.elements[6],b[M+9]=_.elements[7],b[M+10]=_.elements[8],b[M+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-M),M):_.toArray(b,M)}function d(_,b,M,E){let S=_.value,y=b+"_"+M;if(Array.isArray(S)){E[y]===void 0&&(E[y]=[]);let T=E[y],L=!1;for(let I=0;I<S.length;I++)f(S[I],T,I)===!0&&(L=!0);return L}return f(S,E,y)}function f(_,b,M){if(b[M]===void 0)return typeof _=="number"||typeof _=="boolean"?b[M]=_:ArrayBuffer.isView(_)?b[M]=_.slice():b[M]=_.clone(),!0;{let E=b[M];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return b[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function p(_){let b=_.uniforms,M=0,E=16;for(let y=0,T=b.length;y<T;y++){let L=Array.isArray(b[y])?b[y]:[b[y]];for(let I=0,F=L.length;I<F;I++){let N=L[I],U=Array.isArray(N.value)?N.value:[N.value],P=Array.isArray(b[y])||Array.isArray(N.value),C=M;for(let k=0,z=U.length;k<z;k++){let W=U[k],$=x(W,P),ce=M%E,Me=ce%$.boundary,Ve=ce+Me;M+=Me,Ve!==0&&E-Ve<$.storage&&(M+=E-Ve),k===0&&(C=M),M+=$.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((M-C)/Float32Array.BYTES_PER_ELEMENT),N.__offset=C}}let S=M%E;return S>0&&(M+=E-S),_.__size=M,_.__cache={},this}function x(_,b){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){let b=_.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var tb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ds=null;function nb(){return ds===null&&(ds=new Ii(tb,16,16,or,ci),ds.name="DFG_LUT",ds.minFilter=un,ds.magFilter=un,ds.wrapS=ss,ds.wrapT=ss,ds.generateMipmaps=!1,ds.needsUpdate=!0),ds}var Vh=class{constructor(e={}){let{canvas:t=P0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=li}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,g=new Set([rh,sh,ih]),m=new Set([li,Zi,Do,Fr,eh,th]),_=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,y=[],T=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1,N=null,U=null,P=null,C=null;this._outputColorSpace=Jn;let X=0,k=0,z=null,W=-1,$=null,ce=new vt,Me=new vt,Ve=null,ee=new Ye(0),ve=0,_e=t.width,Ue=t.height,we=1,ze=null,Ft=null,$e=new vt(0,0,_e,Ue),je=new vt(0,0,_e,Ue),ft=!1,he=new Qs,Se=new Pc,be=!1,xe=!1,Te=new ke,Qe=new G,Pe=new vt,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function It(){return z===null?we:1}let q=n;function qt(A,Y){return t.getContext(A,Y)}let ut,zt,Ee,Ot,O,B,w,v,R,V,H,j,ne,Z,J,oe,ae,D,ie,de,pe,ye,Ce;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",dt,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",De,!1),q===null){let Y="webgl2";if(q=qt(Y,A),q===null)throw qt(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(A){throw t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",De,!1),st("WebGLRenderer: "+A.message),A}function Je(){ut=new f1(q),ut.init(),pe=new $M(q,ut),zt=new n1(q,ut,e,pe),Ee=new YM(q,ut),zt.reversedDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),U=q.createFramebuffer(),P=q.createFramebuffer(),C=q.createFramebuffer(),Ot=new g1(q),O=new DM,B=new ZM(q,ut,Ee,O,zt,pe,Ot),w=new d1(I),v=new m_(q),ye=new e1(q,v),R=new p1(q,v,Ot,ye),V=new _1(q,R,v,ye,Ot),D=new x1(q,zt,B),J=new i1(O),H=new PM(I,w,ut,zt,ye,J),j=new QM(I,O),ne=new UM,Z=new HM(ut),ae=new Qv(I,w,Ee,V,p,l),oe=new qM(I,V,zt),Ce=new eb(q,Ot,zt,Ee),ie=new t1(q,ut,Ot),de=new m1(q,ut,Ot),Ot.programs=H.programs,I.capabilities=zt,I.extensions=ut,I.properties=O,I.renderLists=ne,I.shadowMap=oe,I.state=Ee,I.info=Ot}x!==li&&(L=new v1(x,t.width,t.height,a,s,r));let me=new nf(I,q);this.xr=me,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let A=ut.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ut.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(A){A===void 0||A===we||(we=A,this.setSize(_e,Ue,!1))},this.getSize=function(A){return A.set(_e,Ue)},this.setSize=function(A,Y,se=!0){if(me.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=A,Ue=Y,t.width=Math.floor(A*we),t.height=Math.floor(Y*we),se===!0&&(t.style.width=A+"px",t.style.height=Y+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,Y)},this.getDrawingBufferSize=function(A){return A.set(_e*we,Ue*we).floor()},this.setDrawingBufferSize=function(A,Y,se){_e=A,Ue=Y,we=se,t.width=Math.floor(A*se),t.height=Math.floor(Y*se),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,Y)},this.setEffects=function(A){if(x===li){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let Y=0;Y<A.length;Y++)if(A[Y].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ce)},this.getViewport=function(A){return A.copy($e)},this.setViewport=function(A,Y,se,Q){A.isVector4?$e.set(A.x,A.y,A.z,A.w):$e.set(A,Y,se,Q),Ee.viewport(ce.copy($e).multiplyScalar(It()).round())},this.getScissor=function(A){return A.copy(je)},this.setScissor=function(A,Y,se,Q){A.isVector4?je.set(A.x,A.y,A.z,A.w):je.set(A,Y,se,Q),Ee.scissor(Me.copy(je).multiplyScalar(It()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(A){Ee.setScissorTest(ft=A)},this.setOpaqueSort=function(A){ze=A},this.setTransparentSort=function(A){Ft=A},this.getClearColor=function(A){return A.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor(...arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha(...arguments)},this.clear=function(A=!0,Y=!0,se=!0){let Q=0;if(A){let te=!1;if(z!==null){let Ie=z.texture.format;te=g.has(Ie)}if(te){let Ie=z.texture.type,He=m.has(Ie),Le=ae.getClearColor(),Fe=ae.getClearAlpha(),Ke=Le.r,rt=Le.g,Tt=Le.b;He?(_[0]=Ke,_[1]=rt,_[2]=Tt,_[3]=Fe,q.clearBufferuiv(q.COLOR,0,_)):(b[0]=Ke,b[1]=rt,b[2]=Tt,b[3]=Fe,q.clearBufferiv(q.COLOR,0,b))}else Q|=q.COLOR_BUFFER_BIT}Y&&(Q|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(Q|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&q.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",De,!1),L!==null&&L.dispose(),ae.dispose(),ne.dispose(),Z.dispose(),B.dispose(),O.dispose(),w.dispose(),V.dispose(),R.dispose(),ye.dispose(),Ce.dispose(),H.dispose(),me.dispose(),me.removeEventListener("sessionstart",Vf),me.removeEventListener("sessionend",Wf),xr.stop()};function dt(A){A.preventDefault(),ba("WebGLRenderer: Context Lost."),F=!0}function qe(){ba("WebGLRenderer: Context Restored."),F=!1;let A=Ot.autoReset,Y=oe.enabled,se=oe.autoUpdate,Q=oe.needsUpdate,te=oe.type;Je(),Ot.autoReset=A,oe.enabled=Y,oe.autoUpdate=se,oe.needsUpdate=Q,oe.type=te}function De(A){st("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function pt(A){let Y=A.target;Y.removeEventListener("dispose",pt),vn(Y)}function vn(A){Oi(A),O.remove(A)}function Oi(A){let Y=O.get(A).programs;Y!==void 0&&(Y.forEach(function(se){H.releaseProgram(se)}),(A.isShaderMaterial||A.isNodeMaterial)&&H.releaseShaderCache(A))}this.renderBufferDirect=function(A,Y,se,Q,te,Ie){Y===null&&(Y=ht);let He=te.isMesh&&te.matrixWorld.determinantAffine()<0,Le=Bg(A,Y,se,Q,te);Ee.setMaterial(Q,He);let Fe=se.index,Ke=1;if(Q.wireframe===!0){if(Fe=R.getWireframeAttribute(se),Fe===void 0)return;Ke=2}let rt=se.drawRange,Tt=se.attributes.position,We=rt.start*Ke,yt=(rt.start+rt.count)*Ke;Ie!==null&&(We=Math.max(We,Ie.start*Ke),yt=Math.min(yt,(Ie.start+Ie.count)*Ke)),Fe!==null?(We=Math.max(We,0),yt=Math.min(yt,Fe.count)):Tt!=null&&(We=Math.max(We,0),yt=Math.min(yt,Tt.count));let hn=yt-We;if(hn<0||hn===1/0)return;ye.setup(te,Q,Le,se,Fe);let Yt,Wt=ie;if(Fe!==null&&(Yt=v.get(Fe),Wt=de,Wt.setIndex(Yt)),te.isMesh)Q.wireframe===!0?(Ee.setLineWidth(Q.wireframeLinewidth*It()),Wt.setMode(q.LINES)):Wt.setMode(q.TRIANGLES);else if(te.isLine){let On=Q.linewidth;On===void 0&&(On=1),Ee.setLineWidth(On*It()),te.isLineSegments?Wt.setMode(q.LINES):te.isLineLoop?Wt.setMode(q.LINE_LOOP):Wt.setMode(q.LINE_STRIP)}else te.isPoints?Wt.setMode(q.POINTS):te.isSprite&&Wt.setMode(q.TRIANGLES);if(te.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))Wt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let On=te._multiDrawStarts,Ge=te._multiDrawCounts,Zn=te._multiDrawCount,Bt=Fe?v.get(Fe).bytesPerElement:1,_r=O.get(Q).currentProgram.getUniforms();for(let Bn=0;Bn<Zn;Bn++)_r.setValue(q,"_gl_DrawID",Bn),Wt.render(On[Bn]/Bt,Ge[Bn])}else if(te.isInstancedMesh)Wt.renderInstances(We,hn,te.count);else if(se.isInstancedBufferGeometry){let On=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ge=Math.min(se.instanceCount,On);Wt.renderInstances(We,hn,Ge)}else Wt.render(We,hn)};function Gf(A,Y,se,Q){N!==null&&A.isNodeMaterial&&N.setObject(Q,A),be===!0&&J.setState(A,se,!1),A.transparent===!0&&A.side===gn&&A.forceSinglePass===!1?(A.side=Nn,A.needsUpdate=!0,jo(A,Y,Q),A.side=sr,A.needsUpdate=!0,jo(A,Y,Q),A.side=gn):jo(A,Y,Q)}this.compile=function(A,Y,se=null){se===null&&(se=A),N!==null&&N.renderStart(A,Y,se),S=Z.get(se),S.init(Y),T.push(S),se.traverseVisible(function(te){te.isLight&&te.layers.test(Y.layers)&&(S.pushLight(te),te.castShadow&&S.pushShadow(te))}),A!==se&&A.traverseVisible(function(te){te.isLight&&te.layers.test(Y.layers)&&(S.pushLight(te),te.castShadow&&S.pushShadow(te))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),xe=this.localClippingEnabled,be=J.init(this.clippingPlanes,xe),be===!0&&J.setGlobalState(this.clippingPlanes,Y),N!==null&&oe.render(S.state.shadowsArray,se,Y);let Q=new Set;return A.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Ie=te.material;if(Ie)if(Array.isArray(Ie))for(let He=0;He<Ie.length;He++){let Le=Ie[He];Gf(Le,se,Y,te),Q.add(Le)}else Gf(Ie,se,Y,te),Q.add(Ie)}),S=T.pop(),N!==null&&N.renderEnd(),Q},this.compileAsync=function(A,Y,se=null){let Q=this.compile(A,Y,se);return new Promise(te=>{function Ie(){if(Q.forEach(function(He){let Fe=O.get(He).currentProgram;(Fe===void 0||Fe.isReady())&&Q.delete(He)}),Q.size===0){te(A);return}setTimeout(Ie,10)}ut.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let vu=null;function Fg(A){vu&&vu(A)}function Vf(){xr.stop()}function Wf(){xr.start()}let xr=new pm;xr.setAnimationLoop(Fg),typeof self<"u"&&xr.setContext(self),this.setAnimationLoop=function(A){vu=A,me.setAnimationLoop(A),A===null?xr.stop():xr.start()},me.addEventListener("sessionstart",Vf),me.addEventListener("sessionend",Wf),this.render=function(A,Y){if(Y!==void 0&&Y.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;N!==null&&N.renderStart(A,Y);let se=me.enabled===!0&&me.isPresenting===!0,Q=L!==null&&(z===null||se)&&L.begin(I,z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(Y),Y=me.getCamera()),A.isScene===!0&&A.onBeforeRender(I,A,Y,z),S=Z.get(A,T.length),S.init(Y),S.state.textureUnits=B.getTextureUnits(),T.push(S),Te.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Se.setFromArrayCamera(Y):he.setFromProjectionMatrix(Te,Ci,Y.reversedDepth),xe=this.localClippingEnabled,be=J.init(this.clippingPlanes,xe),E=ne.get(A,y.length),E.init(),y.push(E),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let He=I.xr.getDepthSensingMesh();He!==null&&Mu(He,Y,-1/0,I.sortObjects)}Mu(A,Y,0,I.sortObjects),E.finish(),N!==null&&N.updateLights(S.state.lightsArray),I.sortObjects===!0&&E.sort(ze,Ft),ot=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,ot&&ae.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),be===!0&&J.beginShadows();let te=S.state.shadowsArray;if(oe.render(te,A,Y),be===!0&&J.endShadows(),(Q&&L.hasRenderPass())===!1){let He=E.opaque,Le=E.transmissive;if(S.setupLights(),Y.isArrayCamera){let Fe=Y.cameras;if(Le.length>0)for(let Ke=0,rt=Fe.length;Ke<rt;Ke++){let Tt=Fe[Ke];qf(He,Le,A,Tt)}ot&&ae.render(A);for(let Ke=0,rt=Fe.length;Ke<rt;Ke++){let Tt=Fe[Ke];Xf(E,A,Tt,Tt.viewport)}}else Le.length>0&&qf(He,Le,A,Y),ot&&ae.render(A),Xf(E,A,Y)}z!==null&&k===0&&(B.updateMultisampleRenderTarget(z),B.updateRenderTargetMipmap(z)),Q&&L.end(I),A.isScene===!0&&A.onAfterRender(I,A,Y),ye.resetDefaultState(),W=-1,$=null,T.pop(),T.length>0?(S=T[T.length-1],B.setTextureUnits(S.state.textureUnits),be===!0&&J.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,N!==null&&N.renderEnd()};function Mu(A,Y,se,Q){if(A.visible===!1)return;if(A.layers.test(Y.layers)){if(A.isGroup)se=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Y);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let He=Y.isArrayCamera?Se:he;if(!A.frustumCulled||A.intersectsFrustum(He)){Q&&Pe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Te);let Le=V.update(A),Fe=A.material;Fe.visible&&E.push(A,Le,Fe,se,Pe.z,null,Y)}}else if(A.isMesh||A.isLine||A.isPoints){let He=Y.isArrayCamera?Se:he;if(!A.frustumCulled||A.intersectsFrustum(He)){let Le=V.update(A),Fe=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pe.copy(A.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Pe.copy(Le.boundingSphere.center)),Pe.applyMatrix4(A.matrixWorld).applyMatrix4(Te)),Array.isArray(Fe)){let Ke=Le.groups;for(let rt=0,Tt=Ke.length;rt<Tt;rt++){let We=Ke[rt],yt=Fe[We.materialIndex];yt&&yt.visible&&E.push(A,Le,yt,se,Pe.z,We,Y)}}else Fe.visible&&E.push(A,Le,Fe,se,Pe.z,null,Y)}}}let Ie=A.children;for(let He=0,Le=Ie.length;He<Le;He++)Mu(Ie[He],Y,se,Q)}function Xf(A,Y,se,Q){let{opaque:te,transmissive:Ie,transparent:He}=A;S.setupLightsView(se),be===!0&&J.setGlobalState(I.clippingPlanes,se),Q&&Ee.viewport(ce.copy(Q)),te.length>0&&Pl(te,Y,se),Ie.length>0&&Pl(Ie,Y,se),He.length>0&&Pl(He,Y,se),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function qf(A,Y,se,Q){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Q.id]===void 0){let We=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Q.id]=new jn(1,1,{generateMipmaps:!0,type:We?ci:li,minFilter:Us,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let Ie=S.state.transmissionRenderTarget[Q.id],He=Q.viewport||ce;Ie.setSize(He.z*I.transmissionResolutionScale,He.w*I.transmissionResolutionScale);let Le=I.getRenderTarget(),Fe=I.getActiveCubeFace(),Ke=I.getActiveMipmapLevel();I.setRenderTarget(Ie),I.getClearColor(ee),ve=I.getClearAlpha(),ve<1&&I.setClearColor(16777215,.5),I.clear(),ot&&ae.render(se);let rt=I.toneMapping;I.toneMapping=Li;let Tt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),S.setupLightsView(Q),be===!0&&J.setGlobalState(I.clippingPlanes,Q),Pl(A,se,Q),B.updateMultisampleRenderTarget(Ie),B.updateRenderTargetMipmap(Ie),ut.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let yt=0,hn=Y.length;yt<hn;yt++){let Yt=Y[yt],{object:Wt,geometry:On,material:Ge,group:Zn}=Yt;if(Ge.side===gn&&Wt.layers.test(Q.layers)){let Bt=Ge.side;Ge.side=Nn,Ge.needsUpdate=!0,Yf(Wt,se,Q,On,Ge,Zn),Ge.side=Bt,Ge.needsUpdate=!0,We=!0}}We===!0&&(B.updateMultisampleRenderTarget(Ie),B.updateRenderTargetMipmap(Ie))}I.setRenderTarget(Le,Fe,Ke),I.setClearColor(ee,ve),Tt!==void 0&&(Q.viewport=Tt),I.toneMapping=rt}function Pl(A,Y,se){let Q=Y.isScene===!0?Y.overrideMaterial:null;for(let te=0,Ie=A.length;te<Ie;te++){let He=A[te],{object:Le,geometry:Fe,group:Ke}=He,rt=He.material;rt.allowOverride===!0&&Q!==null&&(rt=Q),Le.layers.test(se.layers)&&Yf(Le,Y,se,Fe,rt,Ke)}}function Yf(A,Y,se,Q,te,Ie){N!==null&&te.isNodeMaterial&&N.setObject(A,te),A.onBeforeRender(I,Y,se,Q,te,Ie),A.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),te.onBeforeRender(I,Y,se,Q,A,Ie),te.transparent===!0&&te.side===gn&&te.forceSinglePass===!1?(te.side=Nn,te.needsUpdate=!0,I.renderBufferDirect(se,Y,Q,te,A,Ie),te.side=sr,te.needsUpdate=!0,I.renderBufferDirect(se,Y,Q,te,A,Ie),te.side=gn):I.renderBufferDirect(se,Y,Q,te,A,Ie),A.onAfterRender(I,Y,se,Q,te,Ie)}function Zf(A){let Y=0;for(let se of A)se.texture!==null&&Y++;return Y}function jo(A,Y,se){Y.isScene!==!0&&(Y=ht);let Q=O.get(A),te=S.state.lights,Ie=S.state.shadowsArray,He=te.state.version,Le=H.getParameters(A,te.state,Ie,Y,se,S.state.lightProbeGridArray),Fe=H.getProgramCacheKey(Le),Ke=Q.programs;Q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?Y.environment:null,Q.fog=Y.fog;let rt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Q.envMap=w.get(A.envMap||Q.environment,rt),Q.envMapRotation=Q.environment!==null&&A.envMap===null?Y.environmentRotation:A.envMapRotation,Ke===void 0&&(A.addEventListener("dispose",pt),Ke=new Map,Q.programs=Ke,Q.programVariants=new Map);let Tt=Ke.get(Fe);if(Tt!==void 0){if(Q.currentProgram===Tt&&Q.lightsStateVersion===He)return Jf(A,Le),Tt}else Le.uniforms=H.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,se,Le),A.onBeforeCompile(Le,I),Tt=H.acquireProgram(Le,Fe),Ke.set(Fe,Tt),Q.uniforms=Le.uniforms;let We=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(We.clippingPlanes=J.uniform),Jf(A,Le),Q.needsLights=kg(A),Q.lightsStateVersion=He,Q.needsLights&&(We.ambientLightColor.value=te.state.ambient,We.sunLights.value=te.state.sun,We.sunLightShadows.value=te.state.sunShadow,We.directionalLights.value=te.state.directional,We.directionalLightShadows.value=te.state.directionalShadow,We.spotLights.value=te.state.spot,We.spotLightShadows.value=te.state.spotShadow,We.rectAreaLights.value=te.state.rectArea,We.ltc_1.value=te.state.rectAreaLTC1,We.ltc_2.value=te.state.rectAreaLTC2,We.pointLights.value=te.state.point,We.pointLightShadows.value=te.state.pointShadow,We.hemisphereLights.value=te.state.hemi,We.sunShadowMatrix.value=te.state.sunShadowMatrix,We.sunShadowCascade.value=te.state.sunShadowCascade,We.directionalShadowMatrix.value=te.state.directionalShadowMatrix,We.spotLightMatrix.value=te.state.spotLightMatrix,We.spotLightMap.value=te.state.spotLightMap,We.pointShadowMatrix.value=te.state.pointShadowMatrix),Q.numLightProbeGrids=Zf(S.state.lightProbeGridArray),Q.currentProgram=Tt,Q.uniformsList=null,Tt}function Og(A,Y,se,Q,te){let Ie=O.get(A),He=Ie.currentProgram.id+","+Q+","+te,Le=Ie.programVariants.get(He);return Le===void 0?(Le=jo(A,Y,se),Ie.programVariants.set(He,Le)):(Ie.currentProgram=Le,Ie.uniformsList=null,Ie.outputColorSpace=Q,Ie.toneMapping=te),Le}function $f(A){if(A.uniformsList===null){let Y=A.currentProgram.getUniforms();A.uniformsList=No.seqWithValue(Y.seq,A.uniforms)}return A.uniformsList}function Jf(A,Y){let se=O.get(A);se.outputColorSpace=Y.outputColorSpace,se.batching=Y.batching,se.batchingColor=Y.batchingColor,se.instancing=Y.instancing,se.instancingColor=Y.instancingColor,se.instancingMorph=Y.instancingMorph,se.skinning=Y.skinning,se.morphTargets=Y.morphTargets,se.morphNormals=Y.morphNormals,se.morphColors=Y.morphColors,se.morphTargetsCount=Y.morphTargetsCount,se.numClippingPlanes=Y.numClippingPlanes,se.numIntersection=Y.numClipIntersection,se.vertexAlphas=Y.vertexAlphas,se.vertexTangents=Y.vertexTangents,se.toneMapping=Y.toneMapping}function Bg(A,Y,se,Q,te){Y.isScene!==!0&&(Y=ht),B.resetTextureUnits();let Ie=Y.fog,He=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?Y.environment:null,Le=z===null?I.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:At.workingColorSpace,Fe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ke=w.get(Q.envMap||He,Fe),rt=Q.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Tt=!!se.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),We=!!se.morphAttributes.position,yt=!!se.morphAttributes.normal,hn=!!se.morphAttributes.color,Yt=Li;Q.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Yt=I.toneMapping);let Wt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,On=Wt!==void 0?Wt.length:0,Ge=O.get(Q),Zn=S.state.lights;if(be===!0&&(xe===!0||A!==$)){let jt=A===$&&Q.id===W;J.setState(Q,A,jt)}let Bt=!1,_r=!1;Q.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==Zn.state.version||te.isBatchedMesh&&Ge.batching===!1||!te.isBatchedMesh&&Ge.batching===!0||te.isBatchedMesh&&Ge.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Ge.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Ge.instancing===!1||!te.isInstancedMesh&&Ge.instancing===!0||te.isSkinnedMesh&&Ge.skinning===!1||!te.isSkinnedMesh&&Ge.skinning===!0||te.isInstancedMesh&&Ge.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Ge.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Ge.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Ge.instancingMorph===!1&&te.morphTexture!==null||Ge.envMap!==Ke||Q.fog===!0&&Ge.fog!==Ie||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==J.numPlanes||Ge.numIntersection!==J.numIntersection)||Ge.vertexAlphas!==rt||Ge.vertexTangents!==Tt||Ge.morphTargets!==We||Ge.morphNormals!==yt||Ge.morphColors!==hn||Ge.morphTargetsCount!==On||Ge.numLightProbeGrids!==Zf(S.state.lightProbeGridArray)?Bt=!0:(Ge.outputColorSpace!==Le||Ge.toneMapping!==Yt)&&(_r=!0):(Bt=!0,Ge.__version=Q.version);let Bn=Ge.currentProgram;(Bt===!0||_r===!0)&&(Bn=_r===!0?Og(Q,Y,te,Le,Yt):jo(Q,Y,te),N&&Q.isNodeMaterial&&N.onUpdateProgram(Q,Bn,Ge));let Dl=!1,qs=!1,yr=!1,Dt=Bn.getUniforms(),In=Ge.uniforms;if(Ee.useProgram(Bn.program)&&(Dl=!0,qs=!0,yr=!0),Q.id!==W&&(W=Q.id,qs=!0),Dl||$!==A){Ee.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Dt.setValue(q,"projectionMatrix",A.projectionMatrix),Dt.setValue(q,"viewMatrix",A.matrixWorldInverse);let Sn=Dt.map.cameraPosition;Sn!==void 0&&Sn.setValue(q,Qe.setFromMatrixPosition(A.matrixWorld)),zt.logarithmicDepthBuffer&&Dt.setValue(q,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Dt.setValue(q,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,qs=!0,yr=!0)}if(Ge.needsLights&&(Zn.state.sunShadowMap.length>0&&Dt.setValue(q,"sunShadowMap",Zn.state.sunShadowMap,B),Zn.state.directionalShadowMap.length>0&&Dt.setValue(q,"directionalShadowMap",Zn.state.directionalShadowMap,B),Zn.state.spotShadowMap.length>0&&Dt.setValue(q,"spotShadowMap",Zn.state.spotShadowMap,B),Zn.state.pointShadowMap.length>0&&Dt.setValue(q,"pointShadowMap",Zn.state.pointShadowMap,B)),te.isSkinnedMesh){Dt.setOptional(q,te,"bindMatrix"),Dt.setOptional(q,te,"bindMatrixInverse");let jt=te.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Dt.setValue(q,"boneTexture",jt.boneTexture,B))}te.isBatchedMesh&&(Dt.setOptional(q,te,"batchingTexture"),Dt.setValue(q,"batchingTexture",te._matricesTexture,B),Dt.setOptional(q,te,"batchingIdTexture"),Dt.setValue(q,"batchingIdTexture",te._indirectTexture,B),Dt.setOptional(q,te,"batchingColorTexture"),te._colorsTexture!==null&&Dt.setValue(q,"batchingColorTexture",te._colorsTexture,B));let Bi=se.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&D.update(te,se,Bn),(qs||Ge.receiveShadow!==te.receiveShadow)&&(Ge.receiveShadow=te.receiveShadow,Dt.setValue(q,"receiveShadow",te.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&Y.environment!==null&&(In.envMapIntensity.value=Y.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=nb()),qs){if(Dt.setValue(q,"toneMappingExposure",I.toneMappingExposure),Ge.needsLights&&zg(In,yr),Ie&&Q.fog===!0&&j.refreshFogUniforms(In,Ie),j.refreshMaterialUniforms(In,Q,we,Ue,S.state.transmissionRenderTarget[A.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let jt=M,Sn=0;for(let es of S.state.lightProbeGridArray)es.texture!==null&&(jt.textures[Sn]=es.texture,jt.min[Sn]=es.boundingBox.min,jt.max[Sn]=es.boundingBox.max,jt.resolution[Sn]=es.resolution,jt.intensity[Sn]=es.intensity,Sn++);for(let es in jt)jt[es].length=Sn;In.probesSH.value=jt.textures,In.probesMin.value=jt.min,In.probesMax.value=jt.max,In.probesResolution.value=jt.resolution,In.probesIntensity.value=jt.intensity}No.upload(q,$f(Ge),In,B)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(No.upload(q,$f(Ge),In,B),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Dt.setValue(q,"center",te.center),Dt.setValue(q,"modelViewMatrix",te.modelViewMatrix),Dt.setValue(q,"normalMatrix",te.normalMatrix),Dt.setValue(q,"modelMatrix",te.matrixWorld),Q.uniformsGroups!==void 0){let jt=Q.uniformsGroups;for(let Sn=0,es=jt.length;Sn<es;Sn++){let jf=jt[Sn];Ce.update(jf,Bn),Ce.bind(jf,Bn)}}return Bn}function zg(A,Y){A.ambientLightColor.needsUpdate=Y,A.sunLights.needsUpdate=Y,A.sunLightShadows.needsUpdate=Y,A.directionalLights.needsUpdate=Y,A.directionalLightShadows.needsUpdate=Y,A.pointLights.needsUpdate=Y,A.pointLightShadows.needsUpdate=Y,A.spotLights.needsUpdate=Y,A.spotLightShadows.needsUpdate=Y,A.rectAreaLights.needsUpdate=Y,A.hemisphereLights.needsUpdate=Y}function kg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,Y,se){let Q=O.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),O.get(A.texture).__webglTexture=Y,O.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:se,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Y){let se=O.get(A);se.__webglFramebuffer=Y,se.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(A,Y=0,se=0){z=A,X=Y,k=se;let Q=null,te=!1,Ie=!1;if(A){let Le=O.get(A);if(Le.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(q.FRAMEBUFFER,Le.__webglFramebuffer),ce.copy(A.viewport),Me.copy(A.scissor),Ve=A.scissorTest,Ee.viewport(ce),Ee.scissor(Me),Ee.setScissorTest(Ve),W=-1;return}else if(Le.__webglFramebuffer===void 0)B.setupRenderTarget(A);else if(Le.__hasExternalTextures)B.rebindTextures(A,O.get(A.texture).__webglTexture,O.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let rt=A.depthTexture;if(Le.__boundDepthTexture!==rt){if(rt!==null&&O.has(rt)&&(A.width!==rt.image.width||A.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(A)}}let Fe=A.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ie=!0);let Ke=O.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ke[Y])?Q=Ke[Y][se]:Q=Ke[Y],te=!0):A.samples>0&&B.useMultisampledRTT(A)===!1?Q=O.get(A).__webglMultisampledFramebuffer:Array.isArray(Ke)?Q=Ke[se]:Q=Ke,ce.copy(A.viewport),Me.copy(A.scissor),Ve=A.scissorTest}else ce.copy($e).multiplyScalar(we).round(),Me.copy(je).multiplyScalar(we).round(),Ve=ft;if(se!==0&&(Q=U),Ee.bindFramebuffer(q.FRAMEBUFFER,Q)&&Ee.drawBuffers(A,Q),Ee.viewport(ce),Ee.scissor(Me),Ee.setScissorTest(Ve),te){let Le=O.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Le.__webglTexture,se)}else if(Ie){let Le=Y;for(let Fe=0;Fe<A.textures.length;Fe++){let Ke=O.get(A.textures[Fe]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Fe,Ke.__webglTexture,se,Le)}}else if(A!==null&&se!==0){let Le=O.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Le.__webglTexture,se)}W=-1};function Kf(A){let Y=O.get(A);return(Y.__readFormat!==A.format||Y.__readType!==A.type)&&(Y.__readFormat=A.format,Y.__readType=A.type,Y.__formatReadable=zt.textureFormatReadable(A.format),Y.__typeReadable=zt.textureTypeReadable(A.type)),Y}this.readRenderTargetPixels=function(A,Y,se,Q,te,Ie,He,Le=0){if(!(A&&A.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=O.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe){let Ke=Ee.getBoundFramebuffer(q.READ_FRAMEBUFFER);Ee.bindFramebuffer(q.READ_FRAMEBUFFER,Fe);try{let rt=A.textures[Le],Tt=rt.format,We=rt.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Le);let yt=Kf(rt);if(yt.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=A.width-Q&&se>=0&&se<=A.height-te&&q.readPixels(Y,se,Q,te,pe.convert(Tt),pe.convert(We),Ie)}finally{Ee.bindFramebuffer(q.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(A,Y,se,Q,te,Ie,He,Le=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=O.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe)if(Y>=0&&Y<=A.width-Q&&se>=0&&se<=A.height-te){let Ke=Ee.getBoundFramebuffer(q.READ_FRAMEBUFFER);Ee.bindFramebuffer(q.READ_FRAMEBUFFER,Fe);let rt=A.textures[Le],Tt=rt.format,We=rt.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Le);let yt=Kf(rt);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let hn=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,hn),q.bufferData(q.PIXEL_PACK_BUFFER,Ie.byteLength,q.STREAM_READ),q.readPixels(Y,se,Q,te,pe.convert(Tt),pe.convert(We),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),Ee.bindFramebuffer(q.READ_FRAMEBUFFER,Ke);let Yt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await N0(q,Yt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,hn),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ie),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(hn),q.deleteSync(Yt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Y=null,se=0){let Q=Math.pow(2,-se),te=Math.floor(A.image.width*Q),Ie=Math.floor(A.image.height*Q),He=Y!==null?Y.x:0,Le=Y!==null?Y.y:0;B.setTexture2D(A,0),Ee.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,se,0,0,He,Le,te,Ie),Ee.unbindTexture()},this.copyTextureToTexture=function(A,Y,se=null,Q=null,te=0,Ie=0){let He,Le,Fe,Ke,rt,Tt,We,yt,hn,Yt=A.isCompressedTexture?A.mipmaps[Ie]:A.image;if(se!==null)He=se.max.x-se.min.x,Le=se.max.y-se.min.y,Fe=se.isBox3?se.max.z-se.min.z:1,Ke=se.min.x,rt=se.min.y,Tt=se.isBox3?se.min.z:0;else{let Dt=Math.pow(2,-te);He=Math.floor(A.width*Dt),Le=Math.floor(A.height*Dt),A.isDataArrayTexture?Fe=Yt.depth:A.isData3DTexture?Fe=Math.floor(Yt.depth*Dt):Fe=1,Ke=0,rt=0,Tt=0}Q!==null?(We=Q.x,yt=Q.y,hn=Q.z):(We=0,yt=0,hn=0);let Wt=pe.convert(Y.format),On=pe.convert(Y.type),Ge;Y.isData3DTexture?(B.setTexture3D(Y,0),Ge=q.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(B.setTexture2DArray(Y,0),Ge=q.TEXTURE_2D_ARRAY):(B.setTexture2D(Y,0),Ge=q.TEXTURE_2D),Ee.activeTexture(q.TEXTURE0),Ee.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Y.flipY),Ee.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Ee.pixelStorei(q.UNPACK_ALIGNMENT,Y.unpackAlignment);let Zn=Ee.getParameter(q.UNPACK_ROW_LENGTH),Bt=Ee.getParameter(q.UNPACK_IMAGE_HEIGHT),_r=Ee.getParameter(q.UNPACK_SKIP_PIXELS),Bn=Ee.getParameter(q.UNPACK_SKIP_ROWS),Dl=Ee.getParameter(q.UNPACK_SKIP_IMAGES);Ee.pixelStorei(q.UNPACK_ROW_LENGTH,Yt.width),Ee.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Yt.height),Ee.pixelStorei(q.UNPACK_SKIP_PIXELS,Ke),Ee.pixelStorei(q.UNPACK_SKIP_ROWS,rt),Ee.pixelStorei(q.UNPACK_SKIP_IMAGES,Tt);let qs=A.isDataArrayTexture||A.isData3DTexture,yr=Y.isDataArrayTexture||Y.isData3DTexture;if(A.isDepthTexture){let Dt=O.get(A),In=O.get(Y),Bi=O.get(Dt.__renderTarget),jt=O.get(In.__renderTarget);Ee.bindFramebuffer(q.READ_FRAMEBUFFER,Bi.__webglFramebuffer),Ee.bindFramebuffer(q.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Sn=0;Sn<Fe;Sn++)qs&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,O.get(A).__webglTexture,te,Tt+Sn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,O.get(Y).__webglTexture,Ie,hn+Sn)),q.blitFramebuffer(Ke,rt,Ke+He,rt+Le,We,yt,We+He,yt+Le,q.DEPTH_BUFFER_BIT,q.NEAREST);Ee.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(te!==0||A.isRenderTargetTexture||O.has(A)){let Dt=O.get(A),In=O.get(Y);Ee.bindFramebuffer(q.READ_FRAMEBUFFER,P),Ee.bindFramebuffer(q.DRAW_FRAMEBUFFER,C);for(let Bi=0;Bi<Fe;Bi++)qs?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Dt.__webglTexture,te,Tt+Bi):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Dt.__webglTexture,te),yr?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,In.__webglTexture,Ie,hn+Bi):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,In.__webglTexture,Ie),te!==0?q.blitFramebuffer(Ke,rt,Ke+He,rt+Le,We,yt,We+He,yt+Le,q.COLOR_BUFFER_BIT,q.NEAREST):yr?q.copyTexSubImage3D(Ge,Ie,We,yt,hn+Bi,Ke,rt,He,Le):q.copyTexSubImage2D(Ge,Ie,We,yt,Ke,rt,He,Le);Ee.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else yr?A.isDataTexture||A.isData3DTexture?q.texSubImage3D(Ge,Ie,We,yt,hn,He,Le,Fe,Wt,On,Yt.data):Y.isCompressedArrayTexture?q.compressedTexSubImage3D(Ge,Ie,We,yt,hn,Yt.width,Yt.height,Fe,Wt,Yt.data):q.texSubImage3D(Ge,Ie,We,yt,hn,He,Le,Fe,Wt,On,Yt):A.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ie,We,yt,He,Le,Wt,On,Yt.data):A.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ie,We,yt,Yt.width,Yt.height,Wt,Yt.data):q.texSubImage2D(q.TEXTURE_2D,Ie,We,yt,He,Le,Wt,On,Yt);Ee.pixelStorei(q.UNPACK_ROW_LENGTH,Zn),Ee.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Bt),Ee.pixelStorei(q.UNPACK_SKIP_PIXELS,_r),Ee.pixelStorei(q.UNPACK_SKIP_ROWS,Bn),Ee.pixelStorei(q.UNPACK_SKIP_IMAGES,Dl),Ie===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&q.generateMipmap(Ge),Ee.unbindTexture()},this.initRenderTarget=function(A){O.get(A).__webglFramebuffer===void 0&&B.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?B.setTextureCube(A,0):A.isData3DTexture?B.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?B.setTexture2DArray(A,0):B.setTexture2D(A,0),Ee.unbindTexture()},this.resetState=function(){X=0,k=0,z=null,Ee.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};function Tm(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Rt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Em(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let p=Em(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Em(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Un:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Jt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let x=h.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var ib=new Float64Array(1),vE=new Int32Array(ib.buffer);var Nt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ae=(i,e,t)=>i+(e-i)*t,lr=i=>(i=Nt(i))*i*(3-2*i),Oe=(i,e,t)=>lr((t-i)/(e-i)),bt=(i,e,t)=>Math.exp(-(((i-e)/t)**2)),xn=Math.PI*2;function _l(i){let e=(Math.floor(i*7919)^2654435769)>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var K=Object.fromEntries("pelvis spine chest neck head armL foreL handL armR foreR handR legL shinL footL legR shinR footR skirtF skirtF2 skirtB skirtB2 skirtL skirtR tail tail2 lamp tool".split(" ").map((i,e)=>[i,e])),bE=Object.keys(K).length,Pm=["skin","coat","legs","accent","hair","shoe","apron","wood","glass","paper","lining","trim","metal"],ge=Object.fromEntries(Pm.map((i,e)=>[i,e])),sb={height:1.68,wide:1,belly:0,hunch:0,garment:"coat",hem:.36,flare:.06,head:"none",hair:"short",beard:0,moustache:!1,scarf:!1,shawl:!1,apron:!1,satchel:!1,roll:!1,cup:!1,stick:!1,glasses:!1,belt:!1,sleeves:"long",lampHand:1,gait:{},colors:{}},rb={skin:"#dca27f",coat:"#8a5a3c",legs:"#33364a",accent:"#c8553d",hair:"#3a2419",shoe:"#3b2a22",apron:"#eadfc6",wood:"#8f5f35",glass:"#c9c2a8",paper:"#efe4c9",lining:"#2a2230",trim:"#d9a441",metal:"#6b4a2a"},ob={nora:{height:1.72,garment:"jacket",hem:.8,flare:.035,hair:"bun",roll:!0,collar:!0,pockets:!0,cuffs:!0,gait:{step:1.08,quick:1.05,swing:1.1},colors:{skin:"#e3a585",coat:"#d08a22",legs:"#26395c",hair:"#c8934a",shoe:"#4d2f20",trim:"#8f5512",accent:"#e9d9b4"}},elif:{height:1.68,garment:"coat",hem:.3,flare:.075,hair:"long",satchel:!0,belt:!0,collar:!0,gait:{step:1,sway:.8,swing:.8},colors:{skin:"#d79a74",coat:"#17605a",legs:"#26283a",accent:"#e08a72",hair:"#4b2a18",shoe:"#40251f",wood:"#a9612a",trim:"#0f4643"}},tomas:{height:1.7,wide:1.14,belly:1,garment:"shirt",hem:.86,flare:0,head:"toque",hair:"short",moustache:!0,apron:!0,sleeves:"rolled",gait:{step:.9,sway:1.9,bounce:.8,lean:-.05},colors:{skin:"#cf8d66",coat:"#b23f2a",legs:"#4a4754",accent:"#f4ead4",apron:"#f1e5cb",hair:"#2c1a14",shoe:"#3a2a24"}},amara:{height:1.84,wide:.95,garment:"dress",hem:.05,flare:.13,hair:"curls",belt:!0,earrings:!0,sleeves:"wide",bands:!0,gait:{step:.95,sway:1.5,bounce:.6,lean:-.03,swing:.8},colors:{skin:"#7a452c",coat:"#c4304a",legs:"#6f1c33",accent:"#eea42a",shoe:"#5a2a1c",trim:"#f0b13c",hair:"#1c1210"}},jonas:{height:1.74,wide:1.06,belly:.35,hunch:.22,garment:"coat",hem:.42,flare:.05,head:"cap",hair:"short",beard:1,cup:!0,buttons:!0,collar:!0,piping:!0,lampHand:-1,gait:{step:.8,quick:.92,sway:1.3,lean:.06,swing:.6},colors:{skin:"#dd9c80",coat:"#24406e",legs:"#393b47",accent:"#24406e",hair:"#f0e9db",trim:"#eab13f",shoe:"#2e221e",metal:"#e9b84a",paper:"#f3efe4"}},ida:{height:1.5,wide:.94,hunch:1,garment:"dress",hem:.09,flare:.11,hair:"bun",shawl:!0,stick:!0,lampHand:-1,gait:{step:.55,quick:.95,sway:1.2,lean:.05,swing:.3},colors:{skin:"#e8b596",coat:"#4b3860",legs:"#33293f",accent:"#a9608f",hair:"#f2ece4",trim:"#e3b9a0",shoe:"#2b2028",wood:"#94602f"}},yuki:{height:1.61,wide:.93,garment:"coat",hem:.55,flare:.085,hair:"bob",scarf:!0,glasses:!0,pockets:!0,gait:{step:.98,quick:1.08,bounce:1.3},colors:{skin:"#f0c29f",coat:"#86aebc",legs:"#38335a",accent:"#dc3b2a",hair:"#201a26",shoe:"#5b2f2b",trim:"#5f8795",metal:"#3a2a2a"}}},ab=["#f0c4a2","#e3a987","#d79a74","#c98860","#a86b48","#7f4b30","#5c3524"],sf=["#b5482f","#d08a22","#24406e","#17605a","#7a3350","#86aebc","#c9b48a","#4b3860","#5d6b3a","#d9694f","#3d4a63","#93603a","#c4304a","#e0c690","#2f6f8a"],lb=["#26395c","#33364a","#4a4754","#3a2f3f","#4b3a2c","#2b3b3a","#5a4632"],cb=["#201a1e","#2c1a14","#4b2a18","#7a4420","#97391a","#c69045","#d8d0c4","#6b6460"],ps=(i,e)=>i[Math.floor(e*i.length)%i.length];function hb(i,e){let t=_l(i+11),n=ps(e?["coat","jacket","dress","cloak"]:["coat","coat","jacket","dress","cloak","coat","jacket"],t()),s=ps(["none","none","flat","beanie","none","hat","flat","none","beanie"],t()),r=!e&&t()<.2,o={skin:ps(ab,t()),coat:ps(sf,t()),legs:ps(lb,t()),accent:ps(sf,t()),hair:r?"#e9e2d6":ps(cb,t()),trim:ps(sf,t()),shoe:ps(["#3b2a22","#5b2f2b","#2b2028"],t())};return{height:e?1.02+t()*.28:Ae(1.56,1.84,t())-(r?.08:0),wide:.92+t()*.2,belly:e?.25:t()**3,hunch:r?.4+t()*.5:t()*.12,garment:n,hem:n==="jacket"?.78:n==="dress"?.06+t()*.3:.28+t()*.35,flare:n==="jacket"?.03:.05+t()*.09,head:s,hair:ps(["short","bob","bun","long","curls","short"],t()),beard:!e&&n!=="dress"&&s!=="hat"&&t()<.3?.4+t()*.6:0,scarf:t()<.45,shawl:r&&t()<.5,belt:t()<.35,buttons:t()<.4,collar:t()<.6,satchel:t()<.2,apron:n==="dress"&&t()<.25,bands:n==="dress"&&t()<.5,gait:{step:.9+t()*.2,sway:.7+t()*.8,bounce:e?1.7:.7+t()*.6,quick:.94+t()*.14},colors:o}}function ub({who:i,seed:e=1,child:t=!1,height:n,look:s={},colors:r={},props:o=!0}){let a=i?ob[i]:hb(e,t);if(!a)throw new Error(`Nobody here is called ${i}`);let l={...sb,...a,...s,child:t};return n&&(l.height=n),o||Object.assign(l,{roll:!1,satchel:!1,cup:!1,stick:!1}),l.colors={...rb,...a.colors,...s.colors,...r},l.gait={step:1,bounce:1,sway:1,lean:0,swing:1,quick:1,...l.gait},l.seed=e+(i?i.length*13+i.charCodeAt(0):0),l}function db(i){let e=i.height,t=i.child?Nt((1.5-e)/.5):0,n=Ae(.136,.121,t),s=e-n*2,r=s*Ae(.606,.575,t),o=s*Ae(.958,.945,t),a=e/1.68,l=Ae(.158,.142,t)*i.wide*Ae(1,a,.8),c=(o-r)*Ae(.55,.6,t),h=c*.86,u=1+i.belly*.1,d=[l+c*.16*u,o-.03-c*.985,-.02],f=[d[0]+h*.03,d[1]-h*.985,d[2]+h*.15],p=([b,M,E])=>[-b,M,E],x=.078*Ae(1,a,.7)*(1+i.belly*.2),g=.07*Ae(1,a,.6),m=Ae(g,r,.515),_=[];_[K.pelvis]=[0,r+.03*a,0],_[K.spine]=[0,Ae(r,o,.3),-.01],_[K.chest]=[0,Ae(r,o,.62),-.015],_[K.neck]=[0,o+.01,-.012],_[K.head]=[0,s+.03*a,0],_[K.armL]=[l,o-.03,-.012],_[K.foreL]=d,_[K.handL]=f,_[K.armR]=p(_[K.armL]),_[K.foreR]=p(d),_[K.handR]=p(f),_[K.legL]=[x,r,0],_[K.shinL]=[x,m,.012],_[K.footL]=[x,g,-.01],_[K.legR]=p(_[K.legL]),_[K.shinR]=p(_[K.shinL]),_[K.footR]=p(_[K.footL]);for(let b of["skirtF","skirtB","skirtL","skirtR"])_[K[b]]=[0,r+.03*a,0];return _[K.skirtF2]=[0,m,.09],_[K.skirtB2]=[0,m,-.09],_[K.tail]=[.05*a,o+.02,.1*a],_[K.tail2]=[.06*a,o-.17*a,.13*a],_[K.lamp]=[0,0,0],_[K.tool]=[0,0,0],{at:_,h:e,k:a,c:t,skull:n,top:s,hip:r,shoulder:o,sw:l,arm:c,fore:h,hx:x,ankle:g,knee:m,thigh:r-m,shin:m-g,wide:i.garment==="jacket"||i.garment==="shirt"?.05+i.belly*.08:.06+i.flare*1.6+i.belly*.08}}var lf=class{constructor(e,t){this.detail=e,this.random=_l(t+5),this.points=[],this.normals=[],this.slots=[],this.shades=[],this.warms=[],this.bones=[],this.weights=[],this.index=[]}count(e,t=3){return Math.max(Math.max(3,Math.round(t*Math.min(1,this.detail/.3))),Math.round(e*this.detail))}net({cols:e,rows:t,at:n,paint:s,bind:r,flip:o=!1,open:a=!1,rough:l=.0016,from:c=0,to:h=xn}){let u=Array.isArray(t)?t:Array.from({length:t+1},(b,M)=>M/t),d=a?e+1:e,f=this.points.length/3,p=[];for(let b of u)for(let M=0;M<d;M++)p.push(n(c+(h-c)*M/e,b,M,e));let x=[];for(let b=0;b+1<u.length;b++)for(let M=0;M<e;M++){let E=b*d+M,S=b*d+(M+1)%d,y=E+d,T=S+d,L=(M+b)%2?[E,S,y,S,T,y]:[E,S,T,E,T,y];x.push(...o?L.reverse():L)}let g=()=>{let b=p.map(()=>[0,0,0]);for(let M=0;M<x.length;M+=3){let[E,S,y]=[p[x[M]],p[x[M+1]],p[x[M+2]]],[T,L,I,F,N,U]=[S[0]-E[0],S[1]-E[1],S[2]-E[2],y[0]-E[0],y[1]-E[1],y[2]-E[2]],P=[L*U-I*N,I*F-T*U,T*N-L*F];for(let C=0;C<3;C++)for(let X=0;X<3;X++)b[x[M+C]][X]+=P[X]}for(let M of b){let E=Math.hypot(...M)||1;for(let S=0;S<3;S++)M[S]/=E}return b},m=g();l>0&&(p.forEach((b,M)=>{let E=p[M+(M%d===d-1?-1:1)],S=(this.random()-.5)*2*l*Nt(Math.hypot(E[0]-b[0],E[1]-b[1],E[2]-b[2])/.009);for(let y=0;y<3;y++)b[y]+=m[M][y]*S}),m=g());let _=0;for(let b of u)for(let M=0;M<d;M++,_++){let E=c+(h-c)*M/e,[S,y=1,T=0]=s(E,b,p[_]);this.points.push(...p[_]),this.normals.push(...m[_]),this.slots.push(S),this.shades.push(y),this.warms.push(T);let L=r(p[_],E,b).filter(([,F])=>F>.004).sort((F,N)=>N[1]-F[1]).slice(0,4),I=L.reduce((F,[,N])=>F+N,0)||1;for(let F=0;F<4;F++)this.bones.push(L[F]?.[0]??0),this.weights.push((L[F]?.[1]??0)/I)}for(let b of x)this.index.push(f+b)}ball(e,t,{cols:n=12,rows:s=8,paint:r,bind:o,turn:a,rough:l}){let c=a?new mt().setFromEuler(new Dn(...a)):void 0,h=new G;this.net({cols:this.count(n,5),rows:this.count(s,3),paint:r,bind:o,rough:l,at:(u,d)=>{let f=.02+d*(Math.PI-.04);return h.set(Math.sin(u)*Math.sin(f)*t[0],-Math.cos(f)*t[1],Math.cos(u)*Math.sin(f)*t[2]),c&&h.applyQuaternion(c),[e[0]+h.x,e[1]+h.y,e[2]+h.z]}})}tube(e,{cols:t=12,rows:n,paint:s,bind:r,flat:o=1,rough:a,shape:l,inside:c=!1}){let h=zs(e.map(g=>[g[0],g[1],g[2],g[3],g[4]??1])),[u,d,f,p,x]=[new G,new G,new G,[],[]];this.net({cols:this.count(t,4),rows:n??this.count(e.length*4,e.length-1),paint:s,bind:r,rough:a,flip:!c,at:(g,m)=>{h(m,p),h(Math.min(1,m+.01),x);let _=h(Math.max(0,m-.01),[]);u.set(x[0]-_[0],x[1]-_[1],x[2]-_[2]).normalize(),d.set(1,0,0),Math.abs(u.x)>.9&&d.set(0,1,0),d.addScaledVector(u,-d.dot(u)).normalize(),f.crossVectors(u,d);let b=p[3],M=l?l(g,m):1,[E,S]=[Math.sin(g)*b*M,Math.cos(g)*b*p[4]*o*M];return[p[0]+d.x*E+f.x*S,p[1]+d.y*E+f.y*S,p[2]+d.z*E+f.z*S]}})}patch(e,[t,n],[s,r],{lift:o=.006,cols:a=6,rows:l=6,paint:c,bind:h,round:u=0}){let[d,f]=[this.count(a,2)+2,this.count(l,2)+2],p=.01,x=(m,_)=>Nt((m-1)/(_-2)),g=(m,_,b)=>{let M=Ae(t,n,m),E=Ae(s,r,_);u&&(M=Ae(M,(t+n)/2,u*(1-_)**4));let S=e(M,E),[y,T]=[e(M+p,E),e(M,E+p)],[L,I,F,N,U,P]=[y[0]-S[0],y[1]-S[1],y[2]-S[2],T[0]-S[0],T[1]-S[1],T[2]-S[2]],C=[I*P-F*U,F*N-L*P,L*U-I*N],X=Math.hypot(...C)||1;return S.map((k,z)=>k+C[z]/X*b)};this.net({cols:d,rows:f,open:!0,from:0,to:1,paint:c,bind:h,rough:6e-4,at:(m,_)=>{let[b,M]=[Math.round(m*d),Math.round(_*f)],E=b===0||M===0||b===d||M===f;return g(x(b,d),x(M,f),E?-.004:o)}})}};function zs(i){let e=i.length-1;return(t,n=[])=>{let s=Nt(t)*e,r=Math.min(e-1,Math.floor(s)),o=s-r,[a,l,c,h]=[i[Math.max(0,r-1)],i[r],i[r+1],i[Math.min(e,r+2)]];for(let u=0;u<l.length;u++)n[u]=.5*(2*l[u]+(c[u]-a[u])*o+(2*a[u]-5*l[u]+4*c[u]-h[u])*o*o+(3*l[u]-a[u]-3*c[u]+h[u])*o*o*o);return n}}function fb(i,e){let t=new lf(e,i.seed),n=db(i),{at:s,k:r,hip:o,shoulder:a,knee:l,ankle:c,top:h,skull:u,sw:d,arm:f,fore:p}=n,x=e>.6,g=_l(i.seed+3),m=i.garment==="coat"||i.garment==="dress"||i.garment==="cloak",_=Ae(1,r,.75)*Ae(1,i.wide,.7),b=(O,B=1,w=0)=>()=>[O,B,w],M=(...O)=>()=>O.map(B=>[B,1/O.length]),E=Math.max(.03,i.hem*o),S=Ae(o,a,.7),y=Ae(o,a,.36),T=i.belly,L=i.hunch,I=i.garment==="dress"?.93:1,F=i.flare*(m?1.6:1),N=[o+.02,.158+T*.035+F*.35,.122+T*.07+F*.25,.128+T*.02+F*.3,.2],U=[...m?[[E,.165+F,.15+F*.8,.155+F,1],[Ae(E,o,.45),.162+F*.75+T*.02,.14+F*.6+T*.035,.148+F*.7,.75]]:[[E,.163+F+T*.03,.128+F+T*.06,.132+F+T*.02,.35]],N,[y,(.138+T*.066)*I,.108+T*.105,.098+T*.01+L*.02,.05],[S,.158+T*.022,.118+T*.05-L*.01,.112+L*.055,0],[a-.045,.172,.092+T*.02,.112+L*.045,0],[a-.004,.148,.072,.092+L*.02,0],[a+.026,.082,.058,.07,0],[a+.045,.056,.05,.054,0]].map(([O,B,w,v,R])=>[O,B*_*(O>S-.01?d/(.158*_):1),w*_,v*_,R]),P=zs(U),C=[5+Math.floor(g()*3),8+Math.floor(g()*4),g()*9,g()*9],X=O=>.55*Math.sin(C[0]*O+C[2])+.45*Math.sin(C[1]*O+C[3]+Math.sin(O)*1.3),k=[],z=(O,B,w=1)=>{P(B,k);let[v,R,V,H,j]=k,[ne,Z]=[Math.sin(O),Math.cos(O)],J=.86,oe=w*(1+j*(i.garment==="dress"?.1:m?.07:.05)*X(O));return[Math.sign(ne)*Math.abs(ne)**J*R*oe,v+(m?j*.012*X(O+.4):0),Math.sign(Z)*Math.abs(Z)**J*(Z>0?V:H)*oe-.006-L*.012*Oe(y,S,v)]},W=O=>{let[B,w]=[0,1];for(let v=0;v<18;v++)P((B+w)/2,k)[0]<O?B=(B+w)/2:w=(B+w)/2;return B},$=(O,B)=>{let w=O[1],v=Oe(Ae(o,a,.42),Ae(o,a,.75),w),R=Oe(o+.02,Ae(o,a,.36),w)-v,V=Oe(a-.005,a+.05,w)*.7,H=Oe(o+.07*r,o-.1*r,w)*(m?1:.8),j=Oe(l+.1*r,l-.07*r,w),[ne,Z]=[Math.sin(B)**2,Math.cos(B)],J=Z>0?Z*Z:0,oe=Z<0?Z*Z:0;return[[K.neck,V],[K.chest,v-V],[K.spine,R],[K.pelvis,Math.max(0,1-v-R)*(1-H)],[K.skirtF,H*J*(1-j)],[K.skirtB,H*oe*(1-j)],[ce(B)?K.skirtL:K.skirtR,H*ne*(1-j*.88)],[K.skirtF2,H*j*(J+(Z>0?ne*.88:0))],[K.skirtB2,H*j*(oe+(Z>0?0:ne*.88))]]},ce=O=>Math.sin(O)>=0,Me=(O,B)=>1-.2*Math.abs(Math.sin(O))**3*Oe(o-.1,o+.1,B)*Oe(a,S,B),Ve=U.length,ee=ge.coat,ve=i.belt?[W(y-.022*r),W(y+.022*r)]:[2,2],_e=O=>{if(!i.bands)return!1;let B=(O-E)/r;return B>.045&&B<.075||B>.095&&B<.16||B>.18&&B<.195},Ue=[];if(i.bands)for(let O of[.045,.075,.095,.16,.18,.195])Ue.push(W(E+O*r)-.002,W(E+O*r)+.002);if(i.piping)for(let O of[.018,.038])Ue.push(W(E+O*r)-.002,W(E+O*r)+.002);let we=Array.from({length:t.count(m?26:20,8)+1},(O,B,w)=>B/t.count(m?26:20,8)),ze=[...new Set([...we,...x?Ue:[]])].filter(O=>O>=0&&O<=1).sort((O,B)=>O-B);t.net({cols:t.count(44,9),rows:ze,at:(O,B)=>z(O,B),bind:$,rough:.0022*r,paint:(O,B,w)=>{let v=w[1],R=Me(O,v)*(.8+.2*Oe(E,E+.45*r,v))*(1-.3*Ft(X(O))*Oe(o+.05,E,v));if(_e(v-(m?.012*X(O+.4):0)))return[ge.trim,R];let V=v-E-.012*X(O+.4)*(m?1:0);return i.piping&&V>.018*r&&V<.038*r?[ge.trim,R]:[ee,R]}});function Ft(O){return Nt(-O)}e>.15&&t.net({cols:t.count(28,8),rows:x?2:1,flip:!0,rough:0,at:(O,B)=>{let w=z(O,B*.16,.965);return B===0?z(O,0,1):w},bind:$,paint:(O,B)=>[ge.lining,.9-B*.5]});let $e=(O,B,w,v,R)=>t.patch(z,[w,v],[W(O),W(B)],{bind:$,...R});if((x||i.belt)&&i.belt&&t.net({cols:t.count(44,9),rows:[0,.2,.8,1],rough:0,bind:$,at:(O,B)=>z(O,Ae(ve[0],ve[1],B),B===0||B===1?.99:x?1.085:1.12),paint:b(i.garment==="dress"?ge.accent:ge.trim,.95)}),x){if(i.garment==="coat"||i.garment==="jacket"){$e(E+.006,a-.035*r,-.02,.16,{cols:2,rows:18,lift:.007,paint:b(ge.coat,1.06)});for(let O=0;O<(i.buttons?5:4);O++){let B=z(.085,W(Ae(o-.02,a-.07*r,O/(i.buttons?4:3))));t.ball([B[0],B[1],B[2]+.009],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>$(B,.05),paint:b(i.buttons?ge.metal:ge.trim,1.1)})}if(i.buttons)for(let O=0;O<5;O++){let B=z(-.42,W(Ae(o-.02,a-.07*r,O/4)));t.ball([B[0],B[1],B[2]+.006],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>$(B,-.4),paint:b(ge.metal,1.1)})}}if(i.pockets){for(let O of[1,-1]){let B=m?o-.1*r:o-.075*r;$e(B-.02*r,B+.095*r,O*.42,O*1,{lift:.009,paint:(w,v)=>[ge.coat,v>.8?.8:1.05],round:.12}),$e(B+.075*r,B+.1*r,O*.4,O*1.02,{lift:.013,rows:2,paint:b(ge.trim,1)})}m||$e(S-.06*r,S+.03*r,.45,.86,{lift:.008,paint:b(ge.coat,1.06)})}}if(i.apron){let O=m?Math.max(E+.1,o*.35):o*.56,B=m?z:(V,H)=>{let j=Ae(O,a-.08*r,H),ne=z(V,W(Math.max(j,E))),Z=Nt((o+.06-j)/(o*.5));return[ne[0]*(1+Z*.06),j,ne[2]+.012+Z*.012*(1+Math.sin(V*7))-Z*Z*.03]},w=(V,H)=>Ae(.52,1.18,Oe(.78,.66,H))*(V*2-1),v=t.count(16,4)+2,R=t.count(20,5)+2;if(t.net({cols:v,rows:R,open:!0,from:0,to:1,rough:.001,bind:(V,H,j)=>$(V,w(H,j)),at:(V,H)=>{let[j,ne]=[Nt((V*v-1)/(v-2)),Nt((H*R-1)/(R-2))],Z=V===0||V===1||H===0||H===1,J=B(w(j,ne),m?Ae(W(O),W(S+.02),ne):ne),oe=Math.hypot(J[0],J[2])||1,ae=Z?-.004:.012;return[J[0]+J[0]/oe*ae,J[1],J[2]+J[2]/oe*ae]},paint:(V,H)=>[ge.apron,(.9+.12*H)*(Math.abs(V-.5)>.47?.92:1)]}),x){m||t.net({cols:30,rows:[0,.3,.7,1],bind:$,at:(V,H)=>{let j=z(V,W(y+(H-.5)*.028*r+.005),H===0||H===1?1:1.075);return[j[0],j[1],j[2]+.004]},paint:b(ge.apron,.82)});for(let V of[1,-1])t.tube([0,.35,.7,1].map(H=>{let j=Ae(a-.09*r,a+.03*r,H),ne=z(V*Ae(.5,1.7,H),W(j));return[ne[0]*1.03,ne[1]+.006,ne[2]+.012*(1-H),.0085,.6]}),{cols:6,bind:je(K.chest),paint:b(ge.apron,.85)})}}function je(O){return()=>[[O,1]]}let ft=.062*_*(1+T*.25),he=i.garment==="dress";for(let O of[1,-1]){let[B,w,v]=O>0?[K.legL,K.shinL,K.footL]:[K.legR,K.shinR,K.footR],R=n.hx*O,V=J=>{let oe=Oe(l+.05*r,l-.05*r,J[1]);return[[B,1-oe],[w,oe]]},H=he?.7:1;t.tube([[R,o-.01,0,ft*1.12],[R,Ae(o,l,.5),.004,ft*1.02*H],[R,l,.012,ft*.9*H],[R,Ae(l,c,.5),-.004,ft*.86*H],[R,c+.01,-.012,ft*(he?.6:.88)]],{cols:13,rows:t.count(12,5),bind:V,paint:(J,oe)=>[ge.legs,.72+.28*oe-(oe>.97?.3:0)],rough:.002});let j=.95*Ae(1,r,.85),ne=zs([[-.062,.001,.034,.034],[-.05,.036,.075,.04],[0,.043,.094,.041],[.05,.045,.07,.043],[.1,.05,.055,.047],[.142,.038,.042,.036],[.155,2e-4,.002,.002]]),Z=[];t.net({cols:t.count(14,6),rows:t.count(13,5),bind:()=>[[v,1]],rough:.001,flip:!0,at:(J,oe)=>{ne(oe,Z);let[ae,D]=[Math.sin(J),Math.cos(J)],ie=oe>.4?.008*Oe(.4,1,oe):0;return[R+ae*Z[1]*j*(D<0?1.04:.95)+O*.012*Oe(.3,1,oe),(D>0?Z[2]*D**.8*j+.02:.02+D*.02)+ie,(Z[0]+.004)*j]},paint:(J,oe,ae)=>[ge.shoe,ae[1]<.016?.55:.95+.12*bt(oe,.85,.12)]}),t.tube([[R,c+.045*r,-.012,.045*j],[R,c+.01,-.01,.043*j],[R,.03,-.004,.036*j]],{cols:11,rows:x?3:[0,1],bind:()=>[[v,1]],paint:b(ge.shoe,.9)})}let Se=i.sleeves==="rolled",be=i.sleeves==="wide"?1:i.garment==="cloak"?.7:0;for(let O of[1,-1]){let[B,w,v]=O>0?[K.armL,K.foreL,K.handL]:[K.armR,K.foreR,K.handR],[R,V,H]=[s[B],s[w],s[v]],j=.05*_*(1+T*.12)*(i.shawl||i.garment==="cloak"?.86:1),ne=(pe,ye,Ce)=>pe.map((Je,me)=>Ae(Je,ye[me],Ce)),Z=pe=>{let ye=Oe(V[1]+.045*r,V[1]-.045*r,pe[1]);return[[B,1-ye],[w,ye]]},oe=[[...[R[0]-O*.05*r,R[1]+.014*r,R[2]],.004],[R[0]-O*.026*r,R[1]-.004*r,R[2],j*.86,1.2],[...ne(R,V,.13),j*1.12,1.16],[...ne(R,V,.55),j*1.04,1.08],[...V,j*.96],...Se?[[...ne(V,H,.1),j*1.08]]:[[...ne(V,H,.5),j*Ae(.92,1.1,be),Ae(1,1.25,be)],[...ne(V,H,.93),j*Ae(.84,1.25,be),Ae(1,1.6,be)]]];t.tube(oe,{cols:13,rows:t.count(18,6),bind:Z,rough:.002,paint:(pe,ye)=>[ge.coat,(.86+.16*Oe(0,.4,ye))*(Math.sin(pe)*O<-.3?.82:1)*(Se&&ye>.93?1.12:1)]});let ae=oe[oe.length-1];if(x){let pe=Se?ne(V,H,.02):ne(V,H,.78),ye=i.cuffs||i.piping||i.bands?ge.trim:ge.coat;(!be||i.bands)&&t.tube([[...pe,ae[3]*.985],[...ne(pe,ae.slice(0,3),.1),ae[3]*1.1],[...ne(pe,ae.slice(0,3),.95),ae[3]*1.1],[...ne(pe,ae.slice(0,3),1.04),ae[3]*.9]].map(Ce=>[...Ce,ae[4]??1]),{cols:13,rows:[0,.33,.66,1],bind:Z,paint:b(Se?ge.coat:ye,1.05),rough:8e-4}),t.tube([[...ae.slice(0,3),ae[3]*.98,ae[4]??1],[...ne(ae.slice(0,3),V,.06),ae[3]*.8,ae[4]??1],[...ne(ae.slice(0,3),V,.2),.002]],{cols:13,rows:3,bind:Z,paint:b(ge.lining,.8),rough:0,inside:!0})}t.tube([[...ne(V,H,Se?.02:.6),.034*_*(Se?1.05:1)],[...ne(V,H,.6),.032*_],[...H,.0235*_],[H[0],H[1]-.014,H[2]+.002,.024*_]],{cols:10,rows:x?4:[0,1],bind:je(w),paint:b(ge.skin,.96)});let D=1*Ae(1,r,.75),ie=-O,de=[[H[0],H[1]+.012,H[2],.021*D,1.05],[H[0],H[1]-.024*D,H[2]+.004,.0205*D,1.75],[H[0]+ie*.002,H[1]-.06*D,H[2]+.008,.019*D,2.05],[H[0]+ie*.012*D,H[1]-.094*D,H[2]+.012,.0165*D,2],[H[0]+ie*.028*D,H[1]-.122*D,H[2]+.012,.0125*D,1.95],[H[0]+ie*.036*D,H[1]-.132*D,H[2]+.012,.003,1.6]];t.tube(de,{cols:14,rows:t.count(12,4),bind:je(v),rough:8e-4,paint:(pe,ye)=>[ge.skin,1-.1*Oe(.5,1,ye)*(.5+.5*Math.cos(Math.cos(pe)*9)),.25*Oe(.6,1,ye)]}),x&&t.tube([[H[0]+ie*.004,H[1]-.018*D,H[2]+.02*D,.012*D],[H[0]+ie*.012*D,H[1]-.045*D,H[2]+.041*D,.0125*D],[H[0]+ie*.022*D,H[1]-.072*D,H[2]+.047*D,.01*D],[H[0]+ie*.026*D,H[1]-.082*D,H[2]+.046*D,.002]],{cols:8,rows:7,bind:je(v),paint:b(ge.skin,.98),rough:5e-4})}let xe=[0,h+u*.98,.012*r],Te=u*.76,Qe=u*.86,Pe=je(K.head),ht=i.child,ot=(O,B,w=0,v=1)=>{let R=Math.sqrt(Math.max(0,1-Math.abs(B)**2.25)),V=Math.cos(O),H=Math.sin(O),j=Math.atan2(H,V),ne=Ae(ht?.86:.74,1,Oe(-1,.05,B)),Z=H*Te*R*ne,J=V*Qe*R*(V>0?Ae(.93,1,Oe(-1,-.2,B)):Ae(.72,1.06,Oe(-.9,.2,B)));if(v&&V>0){let ae=bt(j,0,.17)*(B<-.16?Oe(-.27,-.16,B):Oe(.3,-.16,B))*u*(ht?.13:.235),D=(bt(j,.4,.2)+bt(j,-.4,.2))*bt(B,.02,.12)*u*.014,ie=bt(j,0,.75)*bt(B,.27,.09)*u*.045,de=bt(j,0,.3)*(bt(B,-.43,.05)-.8*bt(B,-.5,.03)+bt(B,-.56,.05))*u*.028,pe=bt(j,0,.4)*bt(B,-.8,.16)*u*.07,ye=(bt(j,.72,.3)+bt(j,-.72,.3))*bt(B,-.2,.2)*u*.03;J+=ae+ie+pe+de-D+ye*.6,Z+=Math.sign(H)*ye}let oe=Math.hypot(Z/Te,J/Qe,B)||1;return[xe[0]+Z+Z/Te/oe*w,xe[1]+B*u+B/oe*w,xe[2]+J+J/Qe/oe*w]},It=O=>O-.6*Math.sin(O),q=(O,B=1)=>Array.from({length:O+1},(w,v)=>-Math.cos((.02+v/O*(1-.03))*Math.PI)*B);if(t.net({cols:t.count(48,9),rows:q(x?t.count(44,8):t.count(18,6)),rough:3e-4,bind:Pe,at:(O,B)=>ot(It(O),B),paint:(O,B)=>{let w=It(O),v=Math.atan2(Math.sin(w),Math.cos(w)),R=(bt(v,.4,.17)+bt(v,-.4,.17))*bt(B,.075,.075),V=x?bt(v,0,.19)*bt(B,-.5,.03):0,H=(bt(v,.62,.28)+bt(v,-.62,.28))*bt(B,-.2,.17);return[ge.skin,1-R*.2-V*.4-.22*Oe(-.6,-1,B),H*.62+R*.3+.1+bt(v,0,.16)*bt(B,-.14,.1)*.5+V*.7]}}),x)for(let O of[1,-1]){t.tube([[.25,.035,.3],[.33,0,1],[.44,-.012,1.1],[.55,.012,1],[.62,.04,.3]].map(([w,v,R])=>[...ot(O*w,v,3e-4),.0021*R*u/.13]),{cols:6,rows:10,bind:Pe,paint:b(ge.skin,.2),rough:0});let B=i.moustache||i.beard?1.7:1;(!i.glasses||B>1)&&t.tube([[.2,.235,.35],[.34,.275,1],[.52,.28,.9],[.68,.225,.25]].map(([w,v,R])=>[...ot(O*w,v,5e-4),.0031*B*R*u/.13,1.2]),{cols:6,rows:9,bind:Pe,paint:b(ge.hair,.9),rough:0})}if(t.tube([[0,h+u*.5,-.004,.047*_],[0,a+.02,-.01,.05*_],[0,a-.03,-.012,.062*_]],{cols:14,rows:x?4:[0,1],bind:O=>[[K.neck,.6],[O[1]>a+.05?K.head:K.chest,.4]],paint:(O,B)=>[ge.skin,.72+.1*B]}),x&&!["bob","long"].includes(i.hair))for(let O of[1,-1]){let B=ot(O*1.62,0,.004);t.ball(B,[u*.07,u*.2,u*.13],{cols:9,rows:7,turn:[.12,O*-.35,O*.12],bind:Pe,paint:(w,v)=>[ge.skin,.9,.5],rough:4e-4}),i.earrings&&t.ball([B[0]+O*.006,B[1]-u*.33,B[2]+.002],[.011,.017,.007],{cols:8,rows:6,bind:Pe,paint:b(ge.trim,1.15),rough:0})}let qt=(O,B,w,{rows:v=36,cols:R=56,paint:V,bind:H=Pe,low:j=-1,move:ne,rough:Z=.0018}={})=>{let J=t.count(v,8),oe=ae=>x?ae-.42*Math.sin(ae):ae;t.net({cols:t.count(R,9),rows:q(J).map(ae=>Math.max(j,ae)),rough:Z*(x?1:.5),bind:H,at:(ae,D)=>{ae=oe(ae);let ie=Math.atan2(Math.sin(ae),Math.cos(ae)),de=O(ie,D),pe=ot(ae,D,Ae(-.018,typeof B=="function"?B(ie,D):B,de),0);return ne?ne(pe,ie,D):pe},paint:V?(ae,D)=>(ae=oe(ae),V(Math.atan2(Math.sin(ae),Math.cos(ae)),D)):(ae,D)=>[w,.86+.16*Oe(-.2,.9,D)+.06*Math.sin(ae*13)]})},ut=(O,B)=>{let w=Math.sin(O)*Math.sqrt(Math.max(0,1-B*B));return Math.abs(w)<.035?-1.6:Math.sin(Math.abs(w)*34+B*2)},zt=(O,B=11)=>.0026*Math.sin(O*B+1.3*Math.sin(O*3))*(x?1:0);if(i.hair!=="none"||i.head==="none"){let O=i.hair==="none"?"short":i.hair,B=["cap","flat","beanie","hat","toque"].includes(i.head)?.55:1;if(O==="short"&&qt((w,v)=>{let R=Math.abs(w),V=R<.95?.44+.1*Math.sin(w*1.5+.6):R<1.42?Ae(.42,-.16,Oe(.95,1.3,R)):R<1.85?.2:Ae(0,-.62,Oe(1.85,2.3,R));return Oe(V-.05,V+.09,v)},(w,v)=>u*B*(.11+.12*Oe(.2,.8,v)+.1*bt(w,.45,.9)*bt(v,.66,.26))+(x?.0042*Math.sin(w*7+v*6)*Oe(.98,.7,v)*Oe(.1,.5,v+Math.abs(w)*.3):0),ge.hair,{rows:42,move:(w,v,R)=>[w[0]+.01*Oe(.3,1,R),w[1],w[2]],paint:(w,v)=>[ge.hair,.88+.1*Oe(0,.9,v)+.12*Math.sin(w*7+v*6)*Oe(.98,.7,v)]}),O==="bob"||O==="long"){let w=O==="bob"?-.72:-1;qt((v,R)=>{let V=Math.abs(v),H=V<.78?.36:Ae(.36,-1.2,Oe(.78,.98,V));return Oe(H-.03,H+.07,R)},(v,R)=>u*(B*.12+.1*Oe(.5,-.5,R)+.05)+zt(v,14),ge.hair,{rows:40,low:w,move:(v,R,V)=>{let H=Oe(.55,.95,Math.abs(R)),j=Oe(0,-1,V)*H,ne=O==="bob"?.02:.85,Z=Math.sqrt(Math.max(.02,1-Math.min(0,V)**2)),J=Ae(1,Nt(.95/Z,1,O==="bob"?2.4:2.1),j);return[v[0]*J,v[1]-j*u*ne,(v[2]-xe[2])*J+xe[2]-j*(O==="bob"?0:.012)]},paint:(v,R)=>[ge.hair,.9+.3*bt(R,.42,.13)+.08*Math.sin(v*14)-(R<-.93?.4:0)]})}O==="bun"&&(qt((w,v)=>{let R=Math.abs(w),V=R<1.25?Ae(.5,.2,Oe(0,1.2,R)):Ae(.1,-.5,Oe(1.25,2.2,R));return Oe(V-.05,V+.1,v)},(w,v)=>u*(.1+.05*bt(v,.55,.3))*B+(x?.003*ut(w,v):0),ge.hair,{rows:44,rough:8e-4,paint:(w,v)=>[ge.hair,.9+.09*ut(w,v)]}),t.ball([0,xe[1]+u*.62,xe[2]-Qe*1.12],[u*.42,u*.38,u*.36],{cols:14,rows:9,turn:[.5,0,0],bind:Pe,paint:(w,v)=>[ge.hair,.9+.12*Math.sin(w*3+v*9)]}),x&&t.tube([[-.05*r,xe[1]+u*.8,xe[2]-Qe*1.2,.002],[-.045*r,xe[1]+u*.78,xe[2]-Qe*1.2,.004],[.06*r,xe[1]+u*.45,xe[2]-Qe*1.12,.0035],[.066*r,xe[1]+u*.43,xe[2]-Qe*1.12,.002]],{cols:6,rows:5,bind:Pe,paint:b(ge.trim,1),rough:0})),O==="curls"&&qt((w,v)=>{let R=Math.abs(w),V=R<.9?.42:Ae(.42,-.55,Oe(.9,1.3,R));return Oe(V-.06,V+.12,v)},(w,v)=>u*(B<1?.03+.3*Oe(.3,.05,v):1)*(.42+.05*Math.sin(w*7+v*5)+.05*Math.sin(v*13-w*4)),ge.hair,{rough:.006})}if(i.beard){let O=i.beard;qt((B,w)=>{let v=Math.abs(B),R=v<.36?-.4+.1*Oe(0,.36,v):Ae(-.3,.18,Oe(.36,1.3,v)),V=bt(B,0,.17)*bt(w,-.5,.045);return Oe(R+.06,R-.08,w)*Oe(1.62,1.42,v)*(1-V*.9)},(B,w)=>u*(.1+.3*O*bt(w,-.75,.4))+zt(B,17),ge.hair,{rows:40,move:(B,w,v)=>{let R=Oe(-.4,-1,v)*Oe(1.4,.5,Math.abs(w));return[B[0]*(1+.1*R),B[1]-R*u*.5*O,B[2]+R*u*.1]},paint:(B,w)=>[ge.hair,.94+.09*Math.sin(B*17+w*4)]})}if(i.moustache||i.beard)for(let O of[1,-1]){let B=i.moustache?1.15:1;t.tube([[.02,-.335,.03,.035],[.2,-.36,.07,.085],[.42,-.42,.055,.06],[.6*B,-.42+(i.moustache?.03:-.05),.04,.012]].map(([w,v,R,V])=>[...ot(w*O,v,R*u),V*u*B]),{cols:8,rows:t.count(8,3),bind:Pe,paint:b(ge.hair,i.beard?1.04:1),rough:8e-4})}if(i.roll&&x){let[O,B]=[ot(1.45,.2,.008),ot(2,.24,.02)].map(([R,V,H])=>[-R,V,H]),[w,v]=[O.map((R,V)=>R+(O[V]-B[V])*.62),O.map((R,V)=>R+(O[V]-B[V])*.84)];t.tube([[...B,.0045],[...O,.0045],[...w,.0045]],{cols:6,rows:3,bind:Pe,paint:b(ge.trim,2.1),rough:0}),t.tube([[...w,.0045],[...v,8e-4]],{cols:6,rows:2,bind:Pe,paint:(R,V)=>[V>.9?ge.lining:ge.paper,1],rough:0})}if(i.glasses)for(let O of[1,-1]){if(!x)break;let B=ot(O*.42,.06,.018),[w,v]=[u*.235,O*.24];t.tube(Array.from({length:13},(V,H)=>{let j=H/12*xn,ne=Math.cos(j)*w;return[B[0]+ne*Math.cos(v),B[1]+Math.sin(j)*w*.96,B[2]-ne*Math.sin(v)+.004,.0034]}),{cols:6,rows:26,bind:Pe,paint:b(ge.metal),rough:0});let R=[B[0]+O*w*Math.cos(v),B[1]+.008,B[2]-w*Math.abs(Math.sin(v))];t.tube([[...R,.003],[O*(Te+.008),xe[1]+.012,xe[2]+.02,.003],[O*(Te+.004),xe[1]+.005,xe[2]-.03,.002]],{cols:5,rows:4,bind:Pe,paint:b(ge.metal),rough:0}),O>0&&t.tube([[-.016,B[1]+.006,B[2]+.004,.003],[0,B[1]+.012,B[2]+.01,.003],[.016,B[1]+.006,B[2]+.004,.003]],{cols:5,rows:4,bind:Pe,paint:b(ge.metal),rough:0})}let Ee=(O,B,w)=>{let[v,R]=[O[1]-xe[1],O[2]-xe[2]];return[O[0]+w*v,O[1]-B*R-w*O[0],O[2]+B*v]},Ot=(O,{cols:B=30,slot:w,bind:v=Pe,turn:R=[0,0],squash:V=[1,1],paint:H,wave:j=()=>0,rows:ne})=>{let Z=zs(O.map(([oe,ae,D=0])=>[oe,ae,D])),J=[];t.net({cols:t.count(B,7),rows:ne??t.count(O.length*3.2,O.length),bind:v,rough:.0014,at:(oe,ae)=>{Z(ae,J);let D=1+j(oe,ae);return Ee([Math.sin(oe)*J[1]*u*V[0]*D,xe[1]+J[0]*u,xe[2]+Math.cos(oe)*J[1]*u*V[1]*D+J[2]*u],...R)},paint:H??((oe,ae)=>[w,.86+.2*ae])})};if(i.head==="flat"){Ot([[.34,.86],[.46,1,.02],[.72,1.07,.05],[.98,.86,.04],[1.08,.4,0],[1.09,.02,0]],{slot:ge.accent,squash:[.96,1.14],turn:[-.04,.04],paint:(B,w)=>[ge.accent,.78+.26*w+.05*Math.sin(B*8)]});let O=t.count(14,5);for(let B of[0,1])t.net({cols:O,rows:t.count(4,2),open:!0,from:-.95,to:.95,flip:!B,rough:6e-4,bind:Pe,at:(w,v)=>[Math.sin(w)*u*.95,xe[1]+u*(.52-v*.16-B*.05),xe[2]+Math.cos(w)*u*(1+v*.4*Math.cos(w))],paint:b(ge.accent,B?.45:.9)})}if(i.head==="cap"){Ot([[.34,.84],[.41,.91],[.66,.95],[.7,.97]],{slot:ge.trim,squash:[.97,1.12],turn:[-.12,0],rows:4,paint:(B,w)=>[ge.trim,.95]}),Ot([[.64,.93],[.75,1.05],[.98,1.25],[1.09,1.19],[1.17,.7],[1.18,.02]],{slot:ge.accent,squash:[.97,1.08],turn:[-.12,.03],paint:(B,w)=>[ge.accent,.72+.4*w]});let O=t.count(16,6);for(let B of e>.15?[0,1]:[0])t.net({cols:O,rows:t.count(5,2),open:!0,from:-1.05,to:1.05,flip:!B,rough:6e-4,bind:Pe,at:(w,v)=>{let R=.92+v*.52*Math.cos(w*.9)**.7;return Ee([Math.sin(w)*u*.95*(.92+v*.1),xe[1]+u*(.42-v*.17-(1-Math.cos(w))*.05-B*.035),xe[2]+Math.cos(w)*u*R*1.1],-.12,0)},paint:b(ge.lining,B?.6:1.5)});x&&t.ball(Ee([0,xe[1]+u*.86,xe[2]+u*1.2],-.12,0),[u*.13,u*.13,u*.05],{cols:10,rows:6,bind:Pe,paint:b(ge.metal,1.1),rough:0})}if(i.head==="toque"&&(Ot([[.3,.82],[.36,.93],[.74,.96],[.8,.9]],{slot:ge.accent,squash:[.95,1.12],turn:[-.14,.05],paint:(O,B)=>[ge.accent,.92]}),Ot([[.74,.9],[.86,1.12],[1.12,1.34],[1.42,1.22],[1.6,.72],[1.62,.02]],{slot:ge.accent,squash:[.97,1.06],turn:[-.2,.12],wave:(O,B)=>.05*Math.sin(O*9)*bt(B,.35,.35),paint:(O,B)=>[ge.accent,.78+.26*B+.07*Math.sin(O*9)]})),i.head==="beanie"&&(Ot([[.18,.84],[.22,.98],[.5,1],[.55,.92]],{slot:ge.accent,squash:[.92,1.06],turn:[-.1,0],wave:O=>.012*Math.sin(O*24),paint:O=>[ge.accent,.85+.1*Math.sin(O*24)]}),Ot([[.5,.94],[.8,.9],[1.14,.62],[1.3,.2],[1.32,.02]],{slot:ge.accent,squash:[.92,1.06],turn:[-.1,0],wave:O=>.012*Math.sin(O*16)}),t.ball([0,xe[1]+u*1.36,xe[2]-.016],[u*.22,u*.2,u*.22],{cols:9,rows:6,bind:Pe,paint:b(ge.trim),rough:.004})),i.head==="hat"){let O=(B,w)=>w<.4?.03*Math.sin(B*2+1):0;Ot([[.36,.86],[.3,1.1],[.27,1.55],[.31,1.56],[.4,1.1],[.5,.9],[.62,.88],[1.05,.8],[1.18,.6],[1.12,.02]],{slot:ge.accent,squash:[.95,1.08],turn:[-.14,.05],wave:O,paint:(B,w)=>w>.5&&w<.66?[ge.trim,.9]:[ge.accent,w<.2?.55:.95]})}if(i.collar&&x&&t.net({cols:34,rows:7,open:!0,from:.3,to:xn-.3,rough:8e-4,bind:O=>[[K.chest,.7],[K.neck,.3]],at:(O,B)=>{let w=Math.min(O,xn-O),v=bt(w,.42,.28),R=Math.sin(B*Math.PI*.5),V=Math.sin(B*Math.PI)*.034*r;return[Math.sin(O)*(.06+R*.044)*_*1.02,a+.026*r+V-B*B*(.032+.045*v)*r,Math.cos(O)*(.056+R*(.032+.036*v))*_+.004]},paint:(O,B)=>[i.piping?ge.trim:ge.coat,.85+.22*B]}),i.scarf){let O=t.count(12,5),B=(j,ne,Z,J,oe)=>t.net({cols:t.count(36,8),rows:O,rough:.0025,bind:ae=>[[K.neck,.45],[K.chest,.4],[K.head,.15]],at:(ae,D)=>{let ie=D*xn,de=J*(1+.1*Math.sin(ae*5+oe)+.08*Math.sin(ie*3+ae*4));return[Math.sin(ae)*(ne+Math.cos(ie)*de)*1.05,Z+Math.sin(ie)*de*1.15+.012*r*Math.sin(ae*2+oe)-.012*r*Math.cos(ae),Math.cos(ae)*(ne+Math.cos(ie)*de)*1.02-.004]},paint:(ae,D)=>[ge.accent,.84+.14*Math.cos(D*xn)+.08*Math.sin(ae*5+oe+D*12)]});B(0,.084*r,a+.02*r,.04*r,0),B(1,.074*r,a+.07*r,.034*r,2.2);let[w,v,R]=s[K.tail],V=.4*r,H=.42;t.tube([[w-.01,v+.02,R-.02,.012*r,H],[w,v-.01,R+.004,.036*r,.62],[w+.006,v-V*.4,R+.03*r,.046*r,H],[w+.01,v-V*.8,R+.028*r,.05*r,H*.8],[w+.01,v-V*.99,R+.026*r,.05*r,H*.7],[w+.01,v-V,R+.026*r,.004*r,H]],{cols:12,rows:t.count(16,6),bind:j=>{let ne=Oe(v-.12*r,v-.24*r,j[1]);return[[K.tail,1-ne],[K.tail2,ne]]},shape:(j,ne)=>1+.07*Math.sin(j*4+ne*3),paint:(j,ne)=>x&&(ne>.74&&ne<.79||ne>.84&&ne<.89)?[ge.paper,.98]:[ge.accent,.86+.14*ne]})}if(i.shawl){let O=[],B=zs([[a+.075*r,.066,.06,.075],[a+.03*r,.1,.086,.1],[a+.012*r,.196,.112,.138],[a-.05*r,.25,.142,.168],[Ae(a,o,.4),.262,.162,.185],[Ae(a,o,.64),.272,.172,.19],[Ae(a,o,.655),.262,.165,.18]].map(([w,...v])=>[w,...v.map(R=>R*_)]));if(t.net({cols:t.count(48,10),rows:t.count(24,7),flip:!0,rough:.0025,at:(w,v)=>{B(v,O);let[R,V]=[Math.sin(w),Math.cos(w)],H=Oe(.3,1,v),j=H*(.24*r*Math.max(0,-V)**5+.13*r*bt(Math.atan2(R,V),.16,.34)-.05*r*Math.abs(R)),ne=1+H*.04*Math.sin(w*8+v*2)+.03*bt(Math.atan2(R,V)+v*.3,.2,.2);return[R*O[1]*ne,O[0]-j,V*(V>0?O[2]:O[3])*ne-.012-L*.02*(1-H*.6)]},bind:(w,v)=>{let R=Oe(Ae(o,a,.3),Ae(o,a,.66),w[1]),V=Oe(.35,.8,Math.abs(Math.sin(v)))*Oe(a+.03,a-.07,w[1])*.9;return[[K.chest,R*(1-V)],[K.spine,(1-R)*(1-V)],[ce(v)?K.armL:K.armR,V]]},paint:(w,v)=>{let R=x&&(v>.72&&v<.77||v>.81&&v<.9),V=Math.sin(w*24)>0;return R&&(v<.8||V)?[ge.trim,.97]:[ge.accent,.8+.2*Oe(0,.5,v)+.05*Math.sin(w*8+v*2)]}}),x)for(let w=0;w<44;w++){let v=w/44*xn,R=Math.cos(v);B(.97,O);let V=.24*r*Math.max(0,-R)**5+.13*r*bt(Math.atan2(Math.sin(v),R),.16,.34)-.05*r*Math.abs(Math.sin(v)),H=[Math.sin(v)*O[1]*.985,O[0]-V,R*(R>0?O[2]:O[3])*.985-.014],j=Oe(.35,.8,Math.abs(Math.sin(v)))*.9;t.tube([[...H,.0055],[H[0]*1.01,H[1]-.022*r,H[2]*1.01,.005],[H[0]*1.015,H[1]-.045*r,H[2]*1.015,.002]],{cols:4,rows:2,rough:0,bind:()=>[[K.spine,1-j],[ce(v)?K.armL:K.armR,j]],paint:b(ge.accent,.75)})}}if(i.garment==="cloak"){let O=[],B=zs([[a+.05*r,.07,.066,.08],[a-.01*r,.15,.1,.12],[a-.08*r,.225,.13,.16],[y,.255,.165,.19],[Ae(o,y,.1),.275,.185,.215],[Ae(o,y,.07),.262,.175,.2]].map(([w,...v])=>[w,...v.map(R=>R*_)]));t.net({cols:t.count(40,9),rows:t.count(16,6),flip:!0,rough:.002,at:(w,v)=>{B(v,O);let R=1+.05*Oe(.3,1,v)*Math.sin(w*7+1);return[Math.sin(w)*O[1]*R,O[0],Math.cos(w)*(Math.cos(w)>0?O[2]:O[3])*R-.008]},bind:(w,v)=>{let R=Oe(Ae(o,a,.3),Ae(o,a,.7),w[1]),V=Math.sin(v)**2*Oe(a,a-.12,w[1])*.45;return[[K.chest,R*(1-V)],[K.spine,(1-R)*(1-V)],[ce(v)?K.armL:K.armR,V]]},paint:(w,v)=>[ge.coat,1.06-.12*v+.05*Math.sin(w*7+1)]})}if(i.satchel){let O=(.19+i.flare*.5)*_,B=o-.03*r,w=R=>[[K.pelvis,.75],[K.skirtL,.25]],v=(R,V,H,j,ne,Z,J,oe,ae=.35)=>t.net({cols:t.count(20,8),rows:t.count(8,4),rough:.001,bind:w,at:(D,ie)=>{let de=ie*Math.PI,[pe,ye]=[Math.sin(D),Math.cos(D)],Ce=Math.sin(de)**ae,Je=me=>Math.sign(me)*Math.abs(me)**.4;return[R+Je(pe)*j*Ce,V-Je(Math.cos(de))*ne,H+Je(ye)*Z*Ce]},paint:b(J,oe)});v(O+.02*r,B-.03*r,.01,.036*r,.09*r,.12*r,ge.wood,.88),v(O+.032*r,B+.012*r,.01,.034*r,.052*r,.127*r,ge.wood,1.08),x&&t.ball([O+.068*r,B-.03*r,.01],[.006,.014,.011],{cols:8,rows:5,bind:w,paint:b(ge.trim,2.2),rough:0});for(let[R,V,H]of[[1.25,-.75,1],[1.9,3.85,-1]]){let j=Array.from({length:9},(ne,Z)=>{let J=Z/8,oe=Ae(B+.05*r,a+.012*r,J),ae=z(Ae(R,V,J),W(oe),1.05);return[ae[0]+(J<.15?.012:0),ae[1]+.008*J,ae[2]+H*.004,.0125*r,.35]});t.tube(j,{cols:6,rows:t.count(20,8),rough:0,bind:ne=>$(ne,0).filter(([Z])=>![K.neck,K.skirtF,K.skirtF2].includes(Z)).concat([[K.chest,.01]]),paint:b(ge.wood,.8)})}}if(i.roll){let O=d+.022*r,B=a-.155*r,w=R=>[O+.02*R,B+R*.1,R-.02],v=()=>[[K.chest,1]];t.tube([[...w(-.27),.03*r],[...w(-.26),.034*r],[...w(0),.0335*r],[...w(.33),.034*r],[...w(.34),.031*r]],{cols:18,rows:t.count(10,4),bind:v,rough:8e-4,paint:(R,V)=>[ge.paper,.92+.08*Math.cos(R*1+1)]});for(let[R,V]of[[.34,-.05],[-.27,.05]])t.tube([[...w(R),.031*r],[...w(R+V*.1),.022*r],[...w(R+V),.012*r],[...w(R+V*1.1),.001]],{cols:14,rows:4,bind:v,rough:0,paint:(H,j)=>[j>.5?ge.lining:ge.paper,j>.3?.55:.8]});if(x)for(let R of[-.12,.2])t.tube([[...w(R),.034*r],[...w(R+.004),.037*r],[...w(R+.012),.037*r],[...w(R+.016),.034*r]],{cols:16,rows:3,bind:v,rough:0,paint:b(ge.trim,1.1)})}if(i.cup){let O=je(K.tool),B=zs([[-.045,.024],[-.043,.036],[0,.0395],[.045,.043],[.048,.041],[.044,.038],[.02,.036],[.018,.001]]),w=[];t.net({cols:t.count(20,8),rows:t.count(20,7),bind:O,rough:4e-4,at:(v,R)=>(B(R,w),[Math.sin(v)*w[1],w[0],Math.cos(v)*w[1]]),paint:(v,R)=>R>.86?[ge.wood,.7]:R>.45&&R<.72?[ge.accent,.95]:[ge.paper,1]}),t.tube([[.036,.028,0,.0055],[.066,.022,0,.0055],[.07,-.008,0,.0055],[.036,-.024,0,.0055]],{cols:6,rows:9,bind:O,paint:b(ge.paper),rough:0})}if(i.stick){let O=o*.93,B=je(K.tool);t.tube([[0,.012,.07,.006],[0,.03,.05,.0135],[0,.036,0,.0145],[0,.022,-.035,.0135],[0,-.05,-.034,.012],[.004,-O*.5,-.01,.0115],[0,-O+.02,0,.01],[0,-O,0,.007]],{cols:8,rows:t.count(24,8),bind:B,paint:(w,v)=>[v>.96?ge.lining:ge.wood,1-.1*Math.sin(v*40)],rough:.0014})}{let O=i.child?.8:1,B=je(K.lamp),w=t.points.length/3,v=(R,V,H=16)=>{let j=zs(R),ne=[];t.net({cols:t.count(H,6),rows:t.count(R.length*2.4,R.length-1),bind:B,rough:4e-4,at:(Z,J)=>(j(J,ne),[Math.sin(Z)*ne[1]*O,ne[0]*O,Math.cos(Z)*ne[1]*O]),paint:V})};if(x&&t.tube([[-.036,-.082,0,.0035],[-.04,-.05,0,.0035],[-.022,-.012,0,.0038],[0,-.001,0,.0042],[.022,-.012,0,.0038],[.04,-.05,0,.0035],[.036,-.082,0,.0035]].map(R=>R.map(V=>V*O)),{cols:6,rows:18,bind:B,paint:b(ge.metal,.9),rough:0}),v([[-.108,.058],[-.104,.062],[-.092,.045],[-.074,.02],[-.062,.017],[-.058,.001]],(R,V)=>[ge.metal,.75+.5*V]),v([[-.228,.04],[-.205,.05],[-.165,.054],[-.125,.05],[-.106,.042]],()=>[ge.glass,1]),v([[-.262,.001],[-.26,.052],[-.248,.057],[-.232,.052],[-.226,.042]],(R,V)=>[ge.metal,.6+.4*V]),x)for(let R=0;R<4;R++){let V=R/4*xn+.78;t.tube([[-.104,.054],[-.165,.0575],[-.236,.05]].map(([H,j])=>[Math.sin(V)*j*O,H*O,Math.cos(V)*j*O,.0032*O]),{cols:5,rows:4,bind:B,paint:b(ge.metal,.8),rough:0})}t.lampFrom=w}return{clay:t,J:n,stick:o*.93}}var Bo=new Ye("#ffb45c"),pb=`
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
`,Am=i=>i.replace("float dotNL = saturate( dot( geometryNormal, directLight.direction ) );",`float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`).replace("reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );","reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseContribution ) * RECIPROCAL_PI;").replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );","reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseColor ) * RECIPROCAL_PI;").replace(`
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`,"");function qh(i,{rim:e=2.6,wrap:t=.38,carve:n=.42,grain:s=1,rimTint:r="#ffd9ae",person:o=!1,crowd:a}={}){let l={uWrap:{value:t},uRim:{value:e},uCarve:{value:n},uGrain:{value:s},uRimTint:{value:new Ye(r)},uLampLight:{value:0},uLampSelf:{value:1},uLampColor:{value:Bo.clone()},uLampAt:{value:new G},...a?.uniforms};i.userData.dress={rim:l.uRim,wrap:l.uWrap,carve:l.uCarve,grain:l.uGrain,rimTint:l.uRimTint,lampLight:l.uLampLight,lampSelf:l.uLampSelf,lampAt:l.uLampAt,lampColor:l.uLampColor};let c=a?a.isRough?"rough":"crowd":o?"person":"thing";return i.customProgramCacheKey=()=>`people-${c}`,i.onBeforeCompile=h=>{Object.assign(h.uniforms,l);let u=`varying vec3 vRest; varying vec2 vWear; varying vec3 vLampAt; varying float vLampOn; varying float vSeed;
uniform vec3 uLampAt; uniform float uLampLight;
`;a?h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
${u}${a.pars}`).replace("#include <beginnormal_vertex>",a.normal).replace("#include <begin_vertex>",a.position).replace("#include <color_vertex>",""):h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
${u}${o?`attribute vec2 wear;
`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = position; vWear = ${o?"wear":"vec2(0.)"}; vLampOn = uLampLight; vSeed = 0.; vLampAt = (viewMatrix * vec4(uLampAt, 1.)).xyz;`),a&&(h.vertexShader=h.vertexShader.replace("#include <common>",`#define USE_COLOR
${a.isRough?`#define ROUGH
`:""}#include <common>`)),h.fragmentShader=`${a?`#define USE_COLOR
`:""}${a?.isRough?`#define ROUGH
`:""}${h.fragmentShader}`.replace("#include <common>",`#include <common>
${pb}`).replace("#include <lights_physical_pars_fragment>",Am(ct.lights_physical_pars_fragment)).replace("#include <lights_lambert_pars_fragment>",Am(ct.lights_lambert_pars_fragment)).replace("#include <color_fragment>",`#include <color_fragment>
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
          reflectedLight.directDiffuse += (1. - vWear.x) * uLampSelf * pSoft(normal, l, normalize(vViewPosition), uLampColor * vLampOn * 1.5 / (.24 + d2 * 2.), diffuseColor.rgb) * RECIPROCAL_PI; }`)},i}var Br;function Dm(){if(Br)return Br;let i=64,e=new Uint8Array(i*i*4);for(let t=0;t<i*i;t++){let n=Math.hypot(t%i-31.5,Math.floor(t/i)-31.5)/31.5,s=Nt(1-n);e.set([255,255,255,255*Nt(s**3.2*.75+s**14)],t*4)}return Br=new Ii(e,i,i),Br.magFilter=Br.minFilter=un,Br.needsUpdate=!0,Br}var le=Object.fromEntries("hx hy hz pp py pr sp sy sr np ny nr Lx Ly Lz Ls Lt Lb Rx Ry Rz Rs Rt Rb fLx fLy fLz fLp fLt fRx fRy fRz fRp fRt tip breath".split(" ").map((i,e)=>[i,e])),Oo=Object.keys(le).length,mb=Array.from({length:Oo},(i,e)=>e>=le.Lx&&e<=le.Rb||e>=le.np&&e<=le.nr?1:e>=le.sp&&e<=le.sr?.6:0),_t=(i,e=1,t=0)=>Math.sin(i*e+t),ms=(i,e)=>(_t(i,.61,e)+_t(i,.37,e*2.3)+_t(i,.173,e*1.7))/2.2,ni=(i,e,t,n,s,r=0,o=0,a=0)=>{let l=e>0?le.Lx:le.Rx;i[l]=t,i[l+1]=n,i[l+2]=s,i[l+3]=r,i[l+4]=o,i[l+5]=a},ar=(i,e,t,n,s,r=0,o=0)=>{let a=e>0?le.fLx:le.fRx;i[a]=t,i[a+1]=n,i[a+2]=s,i[a+3]=r,i[a+4]=o},rf=(i,e,t,...n)=>{let s=t>0?le.Lx:le.Rx,r=1-e.busy(t);for(let o=0;o<6;o++)i[s+o]=Ae(i[s+o],n[o]??0,r)};function Rm(i,e,t){let{one:n}=e;n.roll&&ni(i,1,.2,-.62,.34,.5,.1,0),n.cup&&ni(i,-1,-.12,-.42+.012*_t(t,.9),.55,-.15,.35,-.15),n.stick&&ni(i,-1,.16,-.72,.46,.1,.4,-.3);let s=e.lampK;if(s>.001){let r=n.lampHand>0?le.Rx:le.Lx,o=[.16+e.J.wide,-.82+e.J.wide*.2,.38,0,.5,0];for(let a=0;a<6;a++)i[r+a]=Ae(i[r+a],o[a],s)}for(let r of[1,-1]){let o=r>0?e.holdL:e.holdR;if(o<.001)continue;let a=r>0?le.Lx:le.Rx,l=e.holdBoth>.5?[-.22,-.5,.52,.1,.9,0]:[.02,-.48,.58,0,.9,0];for(let c=0;c<6;c++)i[a+c]=Ae(i[a+c],l[c],o)}}var cf={stand(i,e,t){let{one:n,luck:s}=e;i.fill(0);let r=Nt(ms(t*.55,s)*2.6,-1,1),o=r*(1.15-Math.abs(r)*.15);i[le.hx]=.03*o,i[le.hy]=-.012-.006*Math.abs(o),i[le.pr]=.045*o,i[le.py]=-.05*o,i[le.sr]=-.06*o+.008*ms(t,s+4),i[le.sy]=.05*o+.03*ms(t*.7,s+2),i[le.sp]=.02+n.gait.lean+n.hunch*.42-n.belly*.05,i[le.pp]=n.hunch*.1;let a=ms(t*.8,s+9);i[le.ny]=.42*Math.sign(a)*lr(Math.abs(a)*1.9-.25),i[le.np]=.05+.05*ms(t*.6,s+7)+n.hunch*.12,i[le.nr]=.05*ms(t*.5,s+5)-.02*o,i[le.breath]=Math.sin(t*1.45+s);for(let l of[1,-1]){let c=Nt(-o*l);ni(i,l,.13+n.belly*.06+.012*_t(t,.9,l+s),-.965,.07+.02*_t(t,.7,l*2+s)+n.hunch*.12,0,.12,.05),ar(i,l,.012+c*.03,0,.012*l+c*.05,0,.16+c*.16)}Rm(i,e,t)},walk(i,e,t){let{one:n,J:s,phase:r}=e,o=n.gait;i.fill(0);let a=Math.max(.05,e.pace),l=Nt(a/1.2,.35,1.6),c=e.stride/s.hip,h=.61,u=Math.cos(xn*(r-.03)),d=Math.sin(xn*(r-.06));i[le.hx]=.026*o.sway*d,i[le.hy]=-.004-.009*o.bounce*l*Math.cos(xn*2*(r-.045)),i[le.hz]=.008*Math.sin(xn*2*r),i[le.py]=-.13*c*.8*u,i[le.pr]=.045*o.sway*d,i[le.pp]=.03+n.hunch*.1,i[le.sp]=.055*l+o.lean+n.hunch*.45-n.belly*.05+.014*Math.cos(xn*2*r),i[le.sy]=.24*c*.8*Math.cos(xn*(r-.06)),i[le.sr]=-.05*o.sway*d,i[le.np]=.06+n.hunch*.1-.02*Math.cos(xn*2*r-.6),i[le.ny]=.1*ms(t*.7,e.luck),i[le.nr]=.02*o.sway*d,i[le.breath]=Math.sin(t*2.2);for(let f of[1,-1]){let p=((f>0?r:r+.5)%1+1)%1,[x,g,m]=[0,0,0];if(p<h)x=c*(h/2-p),m=-.42*(1-Oe(0,.09,p))+.8*Oe(.36,h+.03,p)**1.3;else{let M=(p-h)/(1-h),E=-c*(1-h)*.8,[S,y]=[-c*h/2,c*h/2];x=(2*M**3-3*M*M+1)*S+(M**3-2*M*M+M)*E+(-2*M**3+3*M*M)*y+(M**3-M*M)*E,g=.055*o.bounce**.5*Math.sin(Math.PI*M)**1.2*(.6+.4*l),m=Ae(.8,-.42,Oe(0,.85,M))}ar(i,f,-.018+.02*(o.sway-1),g,x+.015,m,.1);let _=-.52*o.swing*l**.6*Math.cos(xn*((f>0?r:r+.5)-.045))+.06,b=.965-.12*Nt(_+.1)*l;ni(i,f,.12+n.belly*.07-.1*Nt(_),-Math.cos(_)*b,Math.sin(_)*b+n.hunch*.1,0,.15,-.05-.2*_)}if(Rm(i,e,t),n.stick){let f=Math.cos(xn*(r-.05));ni(i,-1,.14,-.7+.03*Math.max(0,-Math.sin(xn*(r-.05))),.48+.16*f,.1,.4,-.3)}else e.lampK>0&&(i[n.lampHand>0?le.Rz:le.Lz]+=.05*e.lampK*Math.cos(xn*r)*n.lampHand)},sit(i,e,t){let{J:n,one:s}=e,r=e.seat/n.hip,o=n.shin/n.hip;i[le.hx]*=.2,i[le.hy]=r+.09-1+.03,i[le.pr]*=.2,i[le.pp]=-.06,i[le.sp]=.1+s.hunch*.4+.02*ms(t*.6,e.luck),i[le.py]=0;let a=Nt(o+.085-r-.03,0,.6),l=Math.max(0,r-o-.1);for(let c of[1,-1])ar(i,c,.03,l,n.thigh/n.hip*Math.sqrt(1-(a*.9)**2)*.96+a*.35-.02+.03*c,l?.25+.12*_t(t,1.6,c):0,.12);for(let c of[1,-1])rf(i,e,c,-.05,-.68+a*.35,.52,.55,.6,-.4);s.stick&&ni(i,-1,0,-.5,.72,.1,.4,-.3)},reach(i,e,t){let n=e.giving;i[le.hz]+=.04,i[le.sp]+=.13-e.one.hunch*.26,i[le.sy]+=-n*.24,i[le.np]=.08,i[le.ny]=n*.05,ar(i,n,.02,0,.12,0,.1),ar(i,-n,.02,0,-.13,.12,.3),ni(i,n,-.12,-.2+.012*_t(t,1.2),.94,.1,1.2,-.25)},lift(i,e,t){let n=e.raises;i[le.sp]-=.06,i[le.sr]+=n*.05,i[le.np]=-.24,i[le.ny]=n*.22,i[le.hy]+=.006,ni(i,n,.48+.02*_t(t,.8),.42+.02*_t(t,1.3),.66,.1,.4,.3)},look(i,e,t){i[le.sp]-=.07,i[le.np]=-.42+.03*ms(t,e.luck),i[le.ny]=.22*ms(t*.5,e.luck+1),i[le.breath]*=1.3},sing(i,e,t){let n=(t*.125+e.luck*.1)%1,s=Oe(0,.16,n)*(1-Oe(.62,.98,n));i[le.sp]=e.one.hunch*.3-.02-.08*s,i[le.hx]=.03*_t(t,.785),i[le.pr]=.04*_t(t,.785),i[le.sr]=-.07*_t(t,.785,-.3),i[le.np]=.02-.3*s,i[le.ny]=.16*_t(t,.39),i[le.nr]=.07*_t(t,.785,.6),i[le.breath]=2.2*s-.6;for(let r of[1,-1])rf(i,e,r,Ae(0,.52,s),Ae(-.55,-.26,s),Ae(.42,.62,s)+.04*_t(t,1.1,r),.35,Ae(.6,1.4,s),-.2)},write(i,e,t){i[le.sp]+=.12,i[le.np]=.42,i[le.ny]=-.08,ni(i,1,-.26,-.46,.5,.2,1.2,0);let n=t*.42%1,s=Oe(.86,1,n);ni(i,-1,Ae(-.12,-.42,Nt(n/.86)*(1-s))+.012*_t(t,17),-.4+.012*_t(t,21,1)+.05*Math.sin(s*Math.PI),.56,.15,.7,.35)},carry(i,e,t){i[le.sp]-=.05;for(let n of[1,-1])ni(i,n,-.1,-.5+.008*_t(t,1.3),.52,.12,1.25,-.1)},wave(i,e,t){let n=e.waves,s=_t(t,7.2);i[le.sr]+=n*.07,i[le.np]=-.08,i[le.nr]=-n*.09,ni(i,n,.56+.17*s,.5-.05*s*s,.34,.25,-1.4,.1)},bow(i,e){i[le.pp]=.42,i[le.sp]=.62,i[le.np]=.75,i[le.ny]=0,i[le.sy]=0,i[le.hz]=-.1,i[le.hy]-=.015,i[le.hx]=0,i[le.pr]=0;for(let t of[1,-1])ar(i,t,0,0,0,0,.12),rf(i,e,t,t<0?-.36:.04,t<0?-.42:-.86,t<0?.36:.2,.3,.4,-.2)},sleep(i,e,t){let n=Math.sin(t*1.05);i.fill(0),i[le.tip]=1,i[le.sp]=.3+.012*n,i[le.np]=.38,i[le.nr]=-.2,i[le.breath]=n*1.8,ar(i,1,.02,0,.12,.5,0),ar(i,-1,.02,0,0,.5,0),ni(i,1,-.12,.1,.86,.1,.9,0),ni(i,-1,-.3,-.36,.5,.2,.5,0)}},Nm=i=>Array.from({length:i},()=>new G),[fn,Pt,Wn,zr,gl,of,Cm]=Nm(7),[ks,hi,xl]=[new mt,new mt,new mt],gb=new ke,xb=new Dn,ti=(i,e,t,n,s="YXZ")=>i.setFromEuler(xb.set(e,t,n,s));function Bs(i,e,t){return gl.copy(e).negate().normalize(),of.copy(t).addScaledVector(gl,-t.dot(gl)).normalize(),Cm.crossVectors(gl,of),i.setFromRotationMatrix(gb.makeBasis(Cm,gl,of))}var hf=class{constructor(e,t){this.one=e,this.J=t,this.luck=_l(e.seed+77)()*40,this.group=new $t,this.bones=t.at.map((s,r)=>{let o=new So;return o.name=Object.keys(K)[r],o.position.set(...s),this.group.add(o),o}),this.rest=t.at.map(s=>new G(...s));let n=(s,r)=>this.rest[r].clone().sub(this.rest[s]);this.limbs=[[K.armL,K.foreL,K.handL,1],[K.armR,K.foreR,K.handR,-1],[K.legL,K.shinL,K.footL,1],[K.legR,K.shinR,K.footR,-1]].map(([s,r,o,a],l)=>{let[c,h]=[n(s,r),n(r,o)],u=new G(0,0,1);return{a:s,b:r,c:o,side:a,isArm:l<2,u:c.length()*(l<2?1:1.012),l:h.length()*(l<2?1:1.012),uq:Bs(new mt,c,u).invert(),lq:Bs(new mt,h,u).invert()}}),this.reachLength=this.limbs[0].u+this.limbs[0].l,this.time=this.luck,this.phase=0,this.pace=1.1,this.stride=1,this.seat=.45,this.lampK=0,this.lampGoal=0,this.holdL=this.holdR=this.holdBoth=0,this.giving=e.stick||e.cup?1:-1,this.raises=this.waves=-1,this.layers=[{name:"stand",w:1,k:1,goal:1}],this.above=[],this.now=new Float32Array(Oo),this.one1=new Float32Array(Oo),this.still=new Float32Array(Oo),this.eye={yaw:0,pitch:0,w:0},this.skirt={f:0,f2:0,b:0,b2:0,vf:0,vf2:0,vb:0,vb2:0},this.swing={lamp:void 0,tail:void 0,tail2:void 0}}busy(e){let{one:t}=this;return e<0&&(t.cup||t.stick)||e>0&&t.roll?1:Math.max(t.lampHand===-e?lr(this.lampK):0,lr(e>0?this.holdL:this.holdR))}strideAt(e){return this.J.hip*this.one.gait.step*1.24*Nt(e/(1.25*Math.sqrt(this.J.hip/.86)),.12,2.2)**.52}blend(e){if(![...this.layers,...this.above].some(o=>o.name==="lift"||o.name==="wave")){let{one:o}=this,a=o.stick||o.cup;this.raises=this.lampK>.3||a?-o.lampHand:-1,this.waves=this.lampK>.3?a?-o.lampHand:o.lampHand:a?1:-1}let{now:t,one1:n,still:s}=this,r=this.time;this.stride=this.strideAt(this.pace),this.phase=(this.phase+e*this.pace/this.stride)%1,cf.stand(s,this,r),t.set(s);for(let o of[this.layers,this.above]){for(let a of o){a.w=Nt(a.w+(e/a.seconds||0)*(a.leaves?-1:1)),a.k+=(a.goal-a.k)*(1-Math.exp(-e*14));let l=lr(a.w)*a.k;if(l<5e-4||a.name==="stand"&&o===this.layers&&!a.under){if(a.name==="stand"&&o===this.layers)for(let h=0;h<Oo;h++)t[h]=Ae(t[h],s[h],lr(a.w));continue}let c=o===this.above;n.set(c?t:s),cf[a.name](n,this,r);for(let h=0;h<Oo;h++)t[h]=Ae(t[h],n[h],l*(c?mb[h]:1))}for(let a=o.length-1;a>=0;a--)o[a].leaves&&o[a].w<=0&&o.splice(a,1);if(o===this.layers){let a=o.findLastIndex(l=>l.w>=1);a>0&&o.splice(0,a)}}}solve(e){let{J:t,bones:n,now:s,rest:r,one:o}=this,a=t.hip,l=(g,m,_)=>{n[g].position.copy(m),n[g].quaternion.copy(_)},c=(g,m)=>fn.copy(r[g]).sub(r[m]).applyQuaternion(n[m].quaternion).add(n[m].position),h=s[le.tip],u=this.tipQ??=new mt;if(ti(u,0,0,h*-Math.PI*.5),ti(ks,s[le.pp],s[le.py],s[le.pr]).premultiply(u),Pt.set(s[le.hx]*a,r[K.pelvis].y+s[le.hy]*a,s[le.hz]*a),h<.01){let g=1/0;for(let m of[this.limbs[2],this.limbs[3]]){this.ankle(m,Wn);let[_,b]=[Wn.x-(Pt.x+r[m.a].x),Wn.z-Pt.z],M=Wn.y+Math.sqrt(Math.max(.01,((m.u+m.l)*.994)**2-_*_-b*b));g=g===1/0?M:-.008*Math.log(Math.exp(-g/.008)+Math.exp(-M/.008))}Pt.y=Math.min(Pt.y,g+r[K.pelvis].y-r[K.legL].y)}Pt.y=Ae(Pt.y,.15*t.k*o.wide+.02,h),Pt.x-=h*.3*t.k,l(K.pelvis,Pt,ks);let d=s[le.breath];ti(hi,s[le.sp]*.45,s[le.sy]*.4,s[le.sr]*.5),n[K.spine].quaternion.copy(ks).multiply(hi),n[K.spine].position.copy(c(K.spine,K.pelvis)),ti(hi,s[le.sp]*.55-d*.011,s[le.sy]*.6,s[le.sr]*.5),n[K.chest].quaternion.copy(n[K.spine].quaternion).multiply(hi),n[K.chest].position.copy(c(K.chest,K.spine)),n[K.chest].scale.set(1+d*.006,1,1+d*.012);let f=s[le.py]+s[le.sy],[p,x]=[s[le.np],s[le.ny]];this.eye.w>.001&&(x=Ae(x,Nt(this.eye.yaw-f,-1.25,1.25),this.eye.w),p=Ae(p,Nt(this.eye.pitch,-.85,.8),this.eye.w)),ti(hi,p,f+x,s[le.nr]+s[le.sr]*.3).premultiply(u),xl.copy(n[K.chest].quaternion).slerp(hi,.5),l(K.neck,c(K.neck,K.chest),xl),l(K.head,c(K.head,K.neck),hi),ti(this.yawQ??=new mt,0,f,0).premultiply(u);for(let g of this.limbs){let{side:m}=g;if(g.isArm){let _=m>0?le.Lx:le.Rx;Pt.set(s[_]*m,s[_+1],s[_+2]).multiplyScalar(this.reachLength).applyQuaternion(this.yawQ);let b=Oe(-.4,.8,s[_+1]);c(g.a,K.chest),fn.y+=b*.035*t.k+d*.0022,fn.addScaledVector(Wn.set(m,0,0).applyQuaternion(n[K.chest].quaternion),-b*.022*t.k);let M=m>0?this.goalL:this.goalR;M&&M.w>.001&&Pt.lerp(Wn.copy(M.at).sub(fn),M.w),Wn.set(-m*.42-m*s[_+3],.3+1.4*Nt(s[_+1]),.9).applyQuaternion(this.yawQ),this.bend(g,fn,Pt,Wn),hi.copy(n[g.b].quaternion),n[g.c].quaternion.copy(hi).multiply(ti(xl,-s[_+5],-m*s[_+4],0))}else{let _=m>0?le.fLx:le.fRx;this.ankle(g,Pt),ti(hi,s[_+3],s[_+4]*m,0),c(g.a,K.pelvis),h>0&&(zr.set(r[g.c].x+.01*m,-a*(m<0?.56:.66),a*(.14+s[_+2])).applyQuaternion(u).add(fn),m<0&&(zr.y=Math.max(zr.y,.05)),Pt.lerp(zr,h),hi.slerp(ti(xl,.5,0,0).premultiply(u),h)),Pt.sub(fn),Wn.set(m*(.12+s[_+4]*.6),.25,1).applyQuaternion(ti(xl,0,s[le.py]*.5,0)).normalize(),h>0&&Wn.lerp(zr.set(0,.3,1).applyQuaternion(u),h),this.bend(g,fn,Pt,Wn),n[g.c].quaternion.copy(hi)}}this.cloth(e)}ankle({side:e,c:t},n){let{now:s,J:r,rest:o}=this,a=e>0?le.fLx:le.fRx,l=s[a+3],c=l>0?.095*r.k:-.05*r.k,{x:h,y:u,z:d}=o[t],[f,p]=[Math.sin(l),Math.cos(l)];return n.set(h+s[a]*r.hip*e,s[a+1]*r.hip+u*p+c*f,s[a+2]*r.hip+d+c-c*p+u*f)}bend(e,t,n,s){let{bones:r}=this,{u:o,l:a}=e,l=Nt(n.length(),Math.abs(o-a)+.02,(o+a)*.9985),c=zr.copy(n).normalize(),h=s.addScaledVector(c,-s.dot(c)).normalize(),u=(o*o-a*a+l*l)/(2*l),d=Math.sqrt(Math.max(0,o*o-u*u))*(e.isArm?-1:1);r[e.a].position.copy(t);let f=r[e.b].position.copy(t).addScaledVector(c,u).addScaledVector(h,d),p=r[e.c].position.copy(t).addScaledVector(c,l),x=new G().subVectors(f,t),g=new G().subVectors(p,f);Bs(r[e.a].quaternion,x,h).multiply(e.uq),Bs(r[e.b].quaternion,g,h).multiply(e.lq)}cloth(e){let{bones:t,skirt:n,rest:s,J:r,one:o}=this,a=(L,I)=>(fn.copy(t[I].position).sub(t[L].position).applyQuaternion(ks.copy(this.tipQ).invert()),Math.atan2(fn.z,-fn.y)),[l,c,h,u]=[a(K.legL,K.shinL),a(K.legR,K.shinR),a(K.shinL,K.footL),a(K.shinR,K.footR)],d=(L,I,F=130,N=15)=>{let U=`v${L}`;if(!(e>0)||e>.2){n[L]=I,n[U]=0;return}let P=Math.ceil(e/.012);for(let C=0;C<P;C++)n[U]+=((I-n[L])*F-n[U]*N)*(e/P),n[L]+=n[U]*(e/P)},f=Math.max(l,c),p=Oe(.8,1.3,f);d("f",Math.max(0,f)*Ae(.9,.98,p)),d("f2",Ae(Nt(Math.max(h,u),0,.6)*.9,Math.max(h,u),p));let x=Math.min(l,c);d("b",Ae(Math.min(0,x)*.85,.2,p)),d("b2",Ae(Math.max(-.42,Math.min(0,h,u)*.55),0,p),90,12);let g=.012*_t(this.time,1.7,this.luck),m=(L,I,F,N=0)=>{let U=L===K.skirtF2||L===K.skirtB2?fn.copy(s[L]).sub(s[I]).applyQuaternion(t[I].quaternion).add(t[I].position):fn.copy(s[L]).sub(s[K.pelvis]).applyQuaternion(t[K.pelvis].quaternion).add(t[K.pelvis].position);t[L].position.copy(U),ti(t[L].quaternion,-F,this.now[le.py]*.7,N).premultiply(this.tipQ)};m(K.skirtF,K.pelvis,n.f+g),m(K.skirtB,K.pelvis,n.b-g);let _=(l+c)/2;m(K.skirtL,K.pelvis,Ae(l*.42+_*.1,f*.9,p),this.now[le.pr]*.5+p*.05),m(K.skirtR,K.pelvis,Ae(c*.42+_*.1,f*.9,p),this.now[le.pr]*.5-p*.05),m(K.skirtF2,K.skirtF,n.f2+g*2),m(K.skirtB2,K.skirtB,n.b2-g*2);let b=this.group.matrixWorld,M=_b.copy(b).invert(),E=(L,I,F,N,U)=>{let P=Pt.copy(I).applyMatrix4(b),C=this.swing[L];(!C||!(e>0)||e>.2||C.at.distanceTo(P)>F*4+.5)&&(C=this.swing[L]={at:P.clone().setY(P.y-F),v:new G});let X=Math.max(1,Math.ceil(e/.01)),k=e/X;for(let z=0;z<X&&k>0;z++)C.v.y-=9.8*k,C.v.x+=U*_t(this.time,1.3,this.luck)*k,C.v.z+=U*_t(this.time,.9,this.luck+1)*k,C.v.multiplyScalar(Math.exp(-N*k)),Wn.copy(C.at).addScaledVector(C.v,k).sub(P).setLength(F).add(P),C.v.subVectors(Wn,C.at).divideScalar(k),C.at.copy(Wn);return zr.copy(C.at).applyMatrix4(M).sub(I)},S=(L,I)=>{let F=L>0?K.handL:K.handR;return I.set(-L*.014,-.075*r.k,.018).applyQuaternion(t[F].quaternion).add(t[F].position)};this.palm=S;let y=S(-o.lampHand,t[K.lamp].position),T=E("lamp",y,.34,3.4,.1);if(ti(ks,0,this.now[le.py]+this.now[le.sy],0),Wn.set(0,0,1).applyQuaternion(ks),Bs(t[K.lamp].quaternion,T,Wn),o.scarf){let L=t[K.tail];L.position.copy(fn.copy(s[K.tail]).sub(s[K.chest]).applyQuaternion(t[K.chest].quaternion).add(t[K.chest].position));let I=new G(0,0,1).applyQuaternion(t[K.chest].quaternion),F=(k,z)=>{let W=k.dot(I);return W<z&&k.addScaledVector(I,z-W),k},N=s[K.tail].distanceTo(s[K.tail2]),U=F(E("tail",L.position,N,3,.7).clone(),.03*r.k+o.belly*.03),P=s[K.tail2].clone().sub(s[K.tail]);Bs(L.quaternion,U,I).multiply(Bs(hi,P,Im).invert());let C=t[K.tail2];C.position.copy(fn.copy(P).applyQuaternion(L.quaternion).add(L.position));let X=F(E("tail2",C.position,N,3,1.2).clone(),-.01);Bs(C.quaternion,X,I).multiply(Bs(hi,P.setX(0).setZ(0),Im).invert())}if(o.cup||o.stick){let L=t[K.tool];S(-1,L.position);let I=[...this.layers,...this.above].reduce((F,N)=>["write","carry","sleep"].includes(N.name)?Math.max(F,lr(N.w)*N.k):F,this.holdR);if(L.scale.setScalar(Math.max(1e-4,1-Oe(.2,.6,I))),o.cup)L.position.add(fn.set(.03,.03,.02).applyQuaternion(this.yawQ)),ti(L.quaternion,0,this.now[le.py]+this.now[le.sy]-2.2,0);else{let F=r.hip*.93,N=this.layers.find(C=>C.name==="walk")?.w??0,U=Math.sin(xn*(this.phase-.1))*.17*lr(N)+.05;ti(L.quaternion,U,this.now[le.py]*.5,.05);let P=L.position.y-Math.cos(U)*F;(P<0||N<.5)&&(L.position.y-=P)}}}update(e){this.time+=e,this.blend(e),this.solve(e)}},_b=new ke,Im=new G(0,0,1);function Yh(i={}){if(i.who==="plumb")return yb(i);let{detail:e=1,pointLight:t=!1}=i,n=ub(i),{clay:s,J:r}=fb(n,e),o=new hf(n,r),{group:a,bones:l}=o;a.name=i.who??"somebody";let c=s.slots.length,h=new Rt,u=new Float32Array(c*3),d=new Float32Array(c*2),f=Pm.map(z=>new Ye(n.colors[z]));for(let z=0;z<c;z++){let W=f[s.slots[z]],$=s.shades[z];u.set([W.r*$,W.g*$,W.b*$],z*3),d.set([s.slots[z]===ge.glass?1:0,s.warms[z]],z*2)}h.setAttribute("position",new Ze(s.points,3)),h.setAttribute("normal",new Ze(s.normals,3)),h.setAttribute("color",new Jt(u,3)),h.setAttribute("wear",new Jt(d,2)),h.setAttribute("skinIndex",new Aa(s.bones,4)),h.setAttribute("skinWeight",new Ze(s.weights,4));let p=s.index.findIndex(z=>z>=s.lampFrom);h.setIndex(s.index);let x=i.material??qh(new Pr({vertexColors:!0,roughness:.82,metalness:0}),{person:!0}),g=new Ca(h,x);g.frustumCulled=!1,g.castShadow=g.receiveShadow=!0;let m=l.map(z=>new ke().makeTranslation(z.position.clone().negate()));m[K.lamp].identity(),m[K.tool].identity(),a.add(g),g.bind(new Ia(l,m),new ke);let _=new bo(new Cr({map:Dm(),color:Bo,blending:Yi,depthWrite:!1,transparent:!0,opacity:0}));_.scale.setScalar(.62),_.visible=!1,l[K.lamp].add(_),_.position.y=-.17;let b=t?new hs(Bo,0,9,1.7):void 0;b&&(x.userData.dress&&(x.userData.dress.lampSelf.value=.3),l[K.lamp].add(b),b.position.y=-.17);let M={left:new $t,right:new $t,both:new $t};a.add(M.left,M.right,M.both);let E={},S=!1,y=0,T,L,I,F,N=new G(1/0),U=0,P=_l(n.seed)()*90,C=(z,W)=>z.head?z.head(W):z.userData?.person?z.userData.person.head(W):z.isObject3D?z.getWorldPosition(W):W.copy(z),X={get light(){return y},set light(z){y=z,z>0&&(S=!0)},get visible(){return S},set visible(z){S=z,z||(y=0)},color:x.userData.dress?.lampColor.value??Bo.clone(),pointLight:b,position:(z=new G)=>l[K.lamp].localToWorld(z.set(0,-.17,0))},k={who:i.who,group:a,mesh:g,material:x,lantern:X,rig:o,height:n.height,colors:n.colors,speed:void 0,pose(z,W=1,{seconds:$=.55,seat:ce}={}){if(!cf[z])throw new Error(`No pose is called ${z}`);ce!==void 0&&(o.seat=ce);let Me=o.layers.at(-1);return Me.name===z?Me.goal=W:(z==="walk"&&(o.phase=.86),o.layers.push({name:z,w:0,k:W,goal:W,seconds:$})),k},over(z,W=1,{seconds:$=.5}={}){for(let Me of o.above)Me.leaves=Me.name!==z;if(!z)return k;let ce=o.above.find(Me=>Me.name===z);return ce?Object.assign(ce,{goal:W,seconds:$}):o.above.push({name:z,w:0,k:W,goal:W,seconds:$}),k},lookAt(z){return L=z??void 0,k},reachFor(z){return I=z??void 0,k},go(z,W,$=1.1*Math.sqrt(r.hip/.86)){return F?.done(!1),new Promise(ce=>{F={x:z,z:W,speed:$,v:0,done:ce},k.pose("walk")})},hold(z,W="right"){let $=E[W];return $&&M[W].remove($),E[W]=z??void 0,z&&M[W].add(z),$},hand(z,W=new G){return a.localToWorld(o.palm(z==="left"?1:-1,W))},head(z=new G){return l[K.head].localToWorld(z.set(0,r.skull*.75,0))},update(z){if(F){let[ee,ve]=[F.x-a.position.x,F.z-a.position.z],_e=Math.hypot(ee,ve);F.v+=Nt(Math.min(F.speed,.25+_e*1.6)-F.v,-z*2.4,z*2.4);let Ue=Math.min(_e,F.v*z);if(_e>.02){let ze=(Math.atan2(ee,ve)-a.rotation.y+Math.PI*3)%xn-Math.PI;a.rotation.y+=ze*(1-Math.exp(-z*6)),a.position.x+=ee/_e*Ue,a.position.z+=ve/_e*Ue}else{let{done:we}=F;F=void 0,k.pose("stand",1,{seconds:.45}),we(!0)}}a.updateMatrixWorld();let W=fn.setFromMatrixPosition(a.matrixWorld);if(z>0&&N.x!==1/0){let ee=Math.hypot(W.x-N.x,W.z-N.z)/z/a.scale.x;U=ee<12?Ae(U,ee,1-Math.exp(-z*9)):U}N.copy(W),o.pace=k.speed??(U>.04?U:1.1*Math.sqrt(r.hip/.86)),o.lampK+=((S?1:0)-o.lampK)*(1-Math.exp(-z*7));for(let[ee,ve]of[["holdL",E.left||E.both],["holdR",E.right||E.both],["holdBoth",E.both]])o[ee]+=((ve?1:0)-o[ee])*(1-Math.exp(-z*8));if(o.eye.w+=((L?1:0)-o.eye.w)*(1-Math.exp(-z*5)),L){C(L,Pt),a.worldToLocal(Pt).sub(l[K.head].position),Pt.y-=r.skull;let ee=1-Math.exp(-z*7);o.eye.yaw+=(Math.atan2(Pt.x,Pt.z)-o.eye.yaw)*ee,o.eye.pitch+=(-Math.atan2(Pt.y,Math.hypot(Pt.x,Pt.z))-o.eye.pitch)*ee}let $=[...o.layers,...o.above].find(ee=>["reach","lift","wave"].includes(ee.name)&&!ee.leaves),ce=!$||$.name==="reach"?o.giving:$.name==="lift"?o.raises:o.waves;for(let[ee,ve]of[["goalL",1],["goalR",-1]]){let _e=o[ee]??={at:new G,w:0};_e.w+=((I&&$&&ve===ce?$.w*$.k:0)-_e.w)*(1-Math.exp(-z*9)),I&&ve===ce&&(C(I,Pt),a.worldToLocal(Pt),Pt.y+=.05,_e.w<.05?_e.at.copy(Pt):_e.at.lerp(Pt,1-Math.exp(-z*12)))}o.update(z),M.left.position.copy(o.palm(1,fn)),M.right.position.copy(o.palm(-1,fn)),M.both.position.copy(M.left.position).add(M.right.position).multiplyScalar(.5),ti(ks,0,o.now[le.py]+o.now[le.sy],0);for(let ee of Object.values(M))ee.quaternion.copy(ks);T!==S&&(T=S,h.setDrawRange(0,S?1/0:p));let Me=o.time*1+P,Ve=y*(1+.035*Math.sin(Me*11.3)*Math.sin(Me*7.1)+.03*Math.sin(Me*3.7));x.userData.dress&&(x.userData.dress.lampLight.value=Ve,l[K.lamp].updateWorldMatrix(!1,!1),X.position(x.userData.dress.lampAt.value)),_.visible=Ve>.004,_.material.opacity=Math.min(1,Ve)*.6,b&&(b.intensity=Ve*1.5)},dispose(){h.dispose(),i.material||x.dispose(),_.material.dispose(),a.removeFromParent()}};return a.userData.person=k,k.update(0),k}function yb({height:i=.34,seed:e=3,pointLight:t=!1}={}){let n=new $t;n.name="plumb";let s=new $t;n.add(s);let r=i/.34,o=(P,C,X)=>{let k=zs(P);return new cs(Array.from({length:X+1},(z,W)=>{let[$,ce]=k(W/X);return new fe(Math.max(0,ce)*r,$*r)}),C)},a=new Pr({color:"#1c4d86",roughness:.16,metalness:0,emissive:"#ffb45c",emissiveIntensity:1}),l={value:1};a.onBeforeCompile=P=>{P.uniforms.uFire=l,P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
varying float vHigh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHigh = position.y;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
varying float vHigh; uniform float uFire;`).replace("#include <emissivemap_fragment>",`
      { float face = clamp(dot(normal, normalize(vViewPosition)), 0., 1.);
        float low = smoothstep(${(.06*r).toFixed(4)}, ${(-.16*r).toFixed(4)}, vHigh);
        // Gold inside, blue where the glass is thick at the edge, as in the star.
        vec3 gold = mix(vec3(1., .42, .08), vec3(1., .74, .34), pow(face, 4.)) * (.5 + .8 * pow(face, 6.));
        vec3 blue = vec3(.02, .16, .8) * (.35 + 1.3 * pow(1. - face, 1.5));
        totalEmissiveRadiance = uFire * mix(blue, gold, smoothstep(.45, .97, face) * mix(.75, 1., low)); }`)};let c=qh(new Pr({color:"#d6a043",roughness:.42,metalness:.25}),{carve:.2,grain:.6});s.add(new Mt(o([[-.15,.012],[-.1,.034],[-.03,.062],[.025,.07],[.06,.052],[.078,.026]],28,26),a)),s.add(new Mt(o([[-.2,5e-4],[-.17,.0075],[-.145,.0165],[-.14,.0165],[-.138,.011]],16,12),c)),s.add(new Mt(o([[.066,.034],[.07,.04],[.082,.038],[.088,.02],[.108,.015],[.114,.02],[.122,.018],[.126,5e-4]],20,20),c));let h=new Mt(new ai(.0125*r,.0032*r,8,20),c);h.position.y=.136*r,s.add(h);for(let P of s.children)P.castShadow=!0;let u=new bo(new Cr({map:Dm(),color:Bo,blending:Yi,depthWrite:!1,transparent:!0,opacity:.6}));u.scale.setScalar(.62*r),s.add(u);let d=new Mt(new ri(.0011*r,.0017*r,.34*r,5,8,!0),new Qn({color:"#ffd79a",transparent:!0,depthWrite:!1,blending:Yi,vertexColors:!0})),f=d.geometry.attributes.position;d.geometry.setAttribute("color",new Ze(Array.from({length:f.count},(P,C)=>{let X=Nt(.5-f.getY(C)/(.34*r))**1.6;return[X,X,X]}).flat(),3)),d.position.y=.318*r,s.add(d);let p=t?new hs(Bo,2,8,1.7):void 0;p&&s.add(p);let x=1,[g,m]=["stand",1],_,b,M=e*3.7,E,S=new G(1/0),[y,T,L,I]=Nm(4),F=new $t;s.add(F);let N=1.25,U={who:"plumb",group:n,mesh:s,height:i,lantern:{get light(){return x},set light(P){x=P},visible:!0,pointLight:p,position:(P=new G)=>s.getWorldPosition(P)},speed:void 0,pose(P,C=1){return g=P,m=C,U},over(P,C=1){return P&&U.pose(P,C),U},lookAt(P){return _=P??void 0,U},reachFor(P){return b=P??void 0,U},go(P,C,X=1.2){return new Promise(k=>{E={x:P,z:C,v:X,done:k}})},hold(P){let C=F.children[0];return F.clear(),P&&F.add(P),C},hand:(P,C=new G)=>s.localToWorld(C.set(0,-.2*r,0)),head:(P=new G)=>s.getWorldPosition(P),update(P){M+=P;let C=M;if(E){let[ce,Me]=[E.x-n.position.x,E.z-n.position.z],Ve=Math.hypot(ce,Me),ee=Math.min(Ve,Math.min(E.v,Ve*2+.05)*P);if(Ve>.01)n.position.x+=ce/Ve*ee,n.position.z+=Me/Ve*ee;else{let{done:ve}=E;E=void 0,ve(!0)}}n.updateMatrixWorld(),fn.setFromMatrixPosition(n.matrixWorld),P>0&&S.x!==1/0&&y.lerp(Pt.subVectors(fn,S).divideScalar(P).clampLength(0,6),1-Math.exp(-P*6)),S.copy(fn),L.set(.05*_t(C,.7),N+.05*_t(C,1.3)+.02*_t(C,2.9),.05*_t(C,.9,1));let[X,k,z]=[.05*_t(C,1.1),.05*_t(C,.8,2),1];(g==="sleep"||g==="sit")&&(L.y=Ae(N,g==="sleep"?.3:.75,m)+.02*_t(C,.8),z=g==="sleep"?.35+.08*_t(C,.9):1),g==="bow"&&(X=.75*m),g==="wave"&&(k=.45*m*_t(C,7)),g==="look"&&(X=-.35*m),g==="lift"&&(L.y+=.5*m),g==="reach"&&(L.z+=.35*m),g==="sing"&&(L.y+=.08*_t(C,1.57),z=1+.25*_t(C,1.57)),g==="write"&&(L.x+=m*(.16*_t(C,.8)+.02*_t(C,9)),L.z+=.2+.03*_t(C,7.3),L.y-=.12,k=.12*_t(C,9)),b&&L.lerp(n.worldToLocal(Lm(b,I)).setY(I.y+.2*r),m),_&&(n.worldToLocal(Lm(_,I)).sub(L).normalize(),X+=.22*I.z,k-=.22*I.x),Pt.copy(y).applyQuaternion(n.getWorldQuaternion(ks).invert()),X+=Nt(Pt.z*.2,-.6,.6),k-=Nt(Pt.x*.2,-.6,.6);let W=P>0?1-Math.exp(-P*5):1;s.position.lerp(L,W),T.x+=(X-T.x)*(P>0?1-Math.exp(-P*7):1),T.z+=(k-T.z)*(P>0?1-Math.exp(-P*7):1),s.rotation.set(T.x,C*.25,T.z);let $=x*z*(1+.03*_t(C,9));l.value=$,u.material.opacity=Nt($)*.55,d.material.opacity=.7*Nt($),p&&(p.intensity=2.2*$)},dispose(){s.traverse(P=>{P.geometry?.dispose(),P.material?.dispose?.()}),n.removeFromParent()}};return n.userData.person=U,U.update(0),U}var Lm=(i,e)=>i.head?i.head(e):i.userData?.person?i.userData.person.head(e):i.isObject3D?i.getWorldPosition(e):e.copy(i);var af=4;var wE=`
#ifndef CROWD
#define CROWD
precision highp sampler3D;
attribute vec2 aBones; attribute float aBlend; attribute vec3 aPaint;
attribute vec4 iPlace, iState, iLook; attribute vec2 iMore;
uniform sampler3D uMoves; uniform vec3 uMovesSize; uniform sampler2D uPaints; uniform vec2 uPaintsSize; uniform float uClock; uniform vec3 uLampLow, uLampHigh;
mat4 oneBone(float b, float time, float z) {
  vec3 at = vec3((b * 3. + .5) / uMovesSize.x, time + .5 / uMovesSize.y, (z + iState.w * ${(af-1).toFixed(1)} + .5) / uMovesSize.z);
  float e = 1. / uMovesSize.x;
  vec4 r0 = texture(uMoves, at), r1 = texture(uMoves, at + vec3(e, 0., 0.)), r2 = texture(uMoves, at + vec3(2. * e, 0., 0.));
  return mat4(r0.x, r1.x, r2.x, 0., r0.y, r1.y, r2.y, 0., r0.z, r1.z, r2.z, 0., r0.w, r1.w, r2.w, 1.);
}
mat4 boneNow(float b) {
  float rest = fract(uClock * .125 + iLook.w);
  mat4 m = iMore.x > .5 ? oneBone(b, rest, ${(af*2).toFixed(1)}) : iState.y < .99 ? oneBone(b, rest, 0.) : mat4(0.);
  if (iState.y > .01 && iMore.x < .5) { mat4 go = oneBone(b, iState.x, ${af.toFixed(1)}); m = iState.y > .99 ? go : m * (1. - iState.y) + go * iState.y; }
  return m;
}
// Far away one bone for each point is enough, and a lantern that hangs still.
#ifdef ROUGH
mat4 poseNow() { return boneNow(aBones.x); }
vec3 lampNow() { return mix(uLampLow, uLampHigh, iState.w); }
#else
vec3 lampNow() { return (boneNow(${K.lamp.toFixed(1)}) * vec4(0., -.17, 0., 1.)).xyz; }
mat4 poseNow() { mat4 m = boneNow(aBones.x); return aBlend > .996 ? m : m * aBlend + boneNow(aBones.y) * (1. - aBlend); }
#endif
vec3 turned(vec3 p) { float s = sin(iPlace.w), c = cos(iPlace.w); return vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s); }
vec3 placed(vec3 p) { return turned(p * iLook.x * vec3(iLook.z, 1., iLook.z)) + iPlace.xyz; }
#endif
`;var ue=(i=0,e=0,t=0)=>new G(i,e,t);function Fn(i){let e=i*7919^2654435769;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ui=(i={})=>qh(new er({vertexColors:!0,...i.material}),{rim:1.3,carve:.15,wrap:.25,...i}),yl=new Ye,[vb,Mb]=[ue(),ue()],bn=class{parts=[];frame=new ke;at(e,t,n,s,r,o=1){let a=this.frame;return this.frame=a.clone().multiply(new ke().compose(ue(e,t,n),new mt().setFromAxisAngle(ue(0,1,0),s),ue(o,o,o))),r(this),this.frame=a,this}add(e,t,{x:n=0,y:s=0,z:r=0,rx:o=0,ry:a=0,rz:l=0,s:c=1}={}){let h=e.index?e.toNonIndexed():e.clone(),{position:u,normal:d}=h.attributes,f=new Float32Array(u.count*3);for(let x=0;x<u.count;x++)typeof t=="function"?yl.set(t(vb.fromBufferAttribute(u,x),Mb.fromBufferAttribute(d,x),x)):yl.set(t),f.set([yl.r,yl.g,yl.b],x*3);for(let x of Object.keys(h.attributes))x!=="position"&&x!=="normal"&&h.deleteAttribute(x);h.setAttribute("color",new Jt(f,3));let p=Array.isArray(c)?ue(...c):ue(c,c,c);return h.applyMatrix4(new ke().compose(ue(n,s,r),new mt().setFromEuler(new Dn(o,a,l)),p)).applyMatrix4(this.frame),this.parts.push(h),this}box(e,t,n,s,r={}){return this.add(new si(e,t,n),s,{...r,y:(r.y??0)+(r.rx||r.rz?0:t/2)})}pole(e,t,n,s,r={},o=10){return this.add(new ri(t,e,n,o),s,{...r,y:(r.y??0)+(r.rx||r.rz?0:n/2)})}turned(e,t,n,s){let r=new cs(e.map(([o,a])=>new fe(Math.max(1e-4,o),a)),t);return this.add(r,n,s)}gable(e,t,n,s,r={}){let o=new ls([[-e/2,0],[e/2,0],[0,t]].map(([a,l])=>new fe(a,l)));return this.add(new Ps(o,{depth:n,bevelEnabled:!1}).translate(0,0,-n/2),s,r)}geometry(){let e=Tm(this.parts);for(let t of this.parts)t.dispose();return e}mesh(e=ui()){return new Mt(this.geometry(),e)}};var bb=document.getElementById("fair"),Pi=new Vh({canvas:bb,powerPreference:"high-performance",antialias:!1});Pi.outputColorSpace=Rr;Pi.toneMapping=Li;var gs=new xo,tn=new Hn(34,1,.3,2400),Di={exposure:{value:1},glow:{value:.55},old:{value:1},dark:{value:0},shape:{value:1},time:{value:0}},Um=(i,e=0)=>new jn(4,4,{type:ci,depthBuffer:i,samples:e}),kr=Um(!0,4),cr=Array.from({length:5},()=>Um(!1)),wb=new Dr(-1,1,1,-1,0,1),ff=new Mt(new Rt().setAttribute("position",new Ze([-1,-1,0,3,-1,0,-1,3,0],3)));ff.frustumCulled=!1;var Fm=new xo;Fm.add(ff);var pf=(i,e,t={})=>new Gn({uniforms:i,fragmentShader:`varying vec2 at;
${e}`,vertexShader:"varying vec2 at; void main(){ at = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",depthTest:!1,depthWrite:!1,...t}),Zh=pf({from:{value:null},dot_:{value:new fe},first:{value:0}},`uniform sampler2D from; uniform vec2 dot_; uniform float first;
  vec3 of(vec2 o){ vec3 c = texture2D(from, at + o * dot_).rgb; if (first > .5) { float l = max(c.r, max(c.g, c.b)); c = min(c, 24.) * smoothstep(.75, 1.7, l); } return c; }
  void main(){ gl_FragColor = vec4((of(vec2(-1., -1.)) + of(vec2(1., -1.)) + of(vec2(-1., 1.)) + of(vec2(1., 1.))) * .25, 1.); }`),uf=pf({from:{value:null},dot_:{value:new fe}},`uniform sampler2D from; uniform vec2 dot_;
  void main(){ vec3 c = texture2D(from, at).rgb * .25; for (int i = 0; i < 4; i++) { float a = float(i) * 1.5708; vec2 o = vec2(cos(a), sin(a)); c += texture2D(from, at + o * dot_ * 1.6).rgb * .125 + texture2D(from, at + vec2(o.x - o.y, o.x + o.y) * dot_).rgb * .0625; } gl_FragColor = vec4(c * .82, 1.); }`,{blending:Yi,transparent:!0}),Sb=pf({from:{value:kr.texture},soft:{value:cr[0].texture},...Di},`uniform sampler2D from, soft; uniform float exposure, glow, old, dark, shape, time;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  vec3 film(vec3 x){ return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
  void main(){
    vec2 d = at - .5; float r = dot(d * vec2(min(shape, 1.4), 1.), d * vec2(min(shape, 1.4), 1.));
    vec3 c = texture2D(from, at).rgb + texture2D(soft, at).rgb * glow;
    c *= exposure * (1. - smoothstep(.10, .95, r) * mix(.55, .8, old)) * (1. - dark);
    float grey = dot(c, vec3(.30, .55, .15));
    c = mix(c, mix(vec3(grey), c, .16 + .55 * smoothstep(.45, .75, 1. - c.b / max(c.r, 1e-4)) * step(c.g, c.r) * smoothstep(.55, .72, c.g / max(c.r, 1e-4))) * vec3(1.08, 1., .87), old);
    c = pow(film(c * 1.25), vec3(1. / 2.2));
    c = mix(c, c * c * (3. - 2. * c), .28);
    float n = hash(gl_FragCoord.xy + fract(time * 7.) * 91.) + hash(gl_FragCoord.yx + fract(time * 5.) * 57.) - 1.;
    gl_FragColor = vec4(c + n * mix(.012, .045, old), 1.);
  }`),df=(i,e)=>{ff.material=i,Pi.setRenderTarget(e),Pi.autoClear=!1,Pi.render(Fm,wb),Pi.autoClear=!0};function Om({W:i,H:e,ratio:t}){Pi.setPixelRatio(t),Pi.setSize(i,e,!1);let[n,s]=[Math.round(i*t),Math.round(e*t)],r=t>1.3||t<.85?2:4;kr.samples!==r&&(kr.samples=r,kr.dispose()),kr.setSize(n,s);for(let o of cr)o.setSize(n=Math.max(2,n>>1),s=Math.max(2,s>>1));Di.shape.value=i/e}function Bm(){Pi.setRenderTarget(kr),Pi.render(gs,tn);let i=kr;cr.forEach((e,t)=>{Zh.uniforms.from.value=i.texture,Zh.uniforms.dot_.value.set(1/i.width,1/i.height),Zh.uniforms.first.value=t?0:1,df(Zh,e),i=e});for(let e=cr.length-1;e>0;e--)uf.uniforms.from.value=cr[e].texture,uf.uniforms.dot_.value.set(1/cr[e].width,1/cr[e].height),df(uf,cr[e-1]);df(Sb,null)}var{sin:Wm,cos:Xm,PI:ko,hypot:hr,floor:zm,abs:vl,atan2:Eb}=Math,Xn=12,_n={x:21,z:-13,high:5.4},Hs={x:-19,z:-21,high:3},et={x:46,z:10},mf=Fn(77),Tb=Float32Array.from({length:65536},()=>mf()),$h=(i,e)=>Tb[(i&255)+(e&255)*256&65535];function Ni(i,e){let[t,n]=[zm(i),zm(e)],[s,r]=[Lt(i-t),Lt(e-n)];return at(at($h(t,n),$h(t+1,n),s),at($h(t,n+1),$h(t+1,n+1),s),r)}var km=(i,e,{x:t,z:n,high:s},r,o)=>s*Lt(1-Xt((hr(i-t,e-n)-r)/o));function wt(i,e){let t=hr(i,e),n=Lt((t-11)/14),s=(Ni(i*.09+40,e*.09+9)-.5)*1.6*n+(Ni(i*.45,e*.45)-.5)*.16*n;s+=km(i,e,_n,1.6,12.5)+km(i,e,Hs,5,13),s+=Lt((t-55)/100)*7*Ni(i*.02,e*.02)-Lt((t-40)/60)*1.5;let r=Lt((hr(i-et.x,e-et.z)-6)/14);return at(.4,s,r)}var qm=new Ii(Uint8Array.from({length:256*256*4},()=>255*mf()),256,256);Object.assign(qm,{wrapS:js,wrapT:js,minFilter:un,magFilter:un,needsUpdate:!0});var zo=()=>({value:new Ye}),on={time:{value:0},noise_:{value:qm},top:zo(),mid:zo(),low:zo(),veil:zo(),sky:zo(),moonIs:zo(),glowTo:{value:ue()},moonTo:{value:ue()},stars:{value:1},haze:{value:.004},rideAt:{value:ue(0,4.3,0)},ride:{value:0},seats:{value:Array.from({length:Xn},()=>ue(0,1,0))},lamps:{value:Array.from({length:6},()=>new vt(0,2,0,0))}},Hm=`
uniform sampler2D noise_; uniform float time, stars, haze, ride; uniform vec3 top, mid, low, veil, sky, moonIs, glowTo, moonTo, rideAt; uniform vec3 seats[${Xn}]; uniform vec4 lamps[6];
float n2(vec2 p){ return texture2D(noise_, p / 256.).r; }
float soft(vec2 p){ return n2(p) * .5 + n2(p * 2.03 + 7.) * .25 + n2(p * 4.1 + 3.) * .125 + n2(p * 8.3) * .0625; }
vec3 distant(vec3 d){ float g = pow(max(dot(normalize(d.xz + 1e-4), glowTo.xz), 0.), 6.); return mix(mid, low, .03 + .42 * g); }
vec3 heaven(vec3 d){ float h = max(d.y, 0.); float g = pow(max(dot(normalize(d.xz + 1e-4), glowTo.xz), 0.), 4.);
  vec3 c = mix(mid, top, smoothstep(.0, .5, h)); return mix(c, low, exp(-h * mix(12., 6.5, g)) * (.08 + .86 * g)); }
const vec3 WARM = vec3(1., .56, .2);
`,di=i=>new Gn({...i,uniforms:{...on,...i.uniforms},vertexShader:Hm+i.vertexShader,fragmentShader:Hm+i.fragmentShader});var nn=(i,e,t)=>new Ye(i,e,t),Gm={old:{top:nn(.03,.035,.04),mid:nn(.12,.13,.14),low:nn(.34,.31,.27),veil:nn(.12,.125,.13),sky:nn(.07,.08,.088),moonIs:nn(.06,.065,.075),stars:0,haze:.0058},fair:{top:nn(.003,.016,.026),mid:nn(.012,.07,.08),low:nn(.62,.17,.07),veil:nn(.03,.066,.07),sky:nn(.022,.052,.07),moonIs:nn(.05,.085,.11),stars:.9,haze:.0022},night:{top:nn(.003,.014,.026),mid:nn(.012,.062,.075),low:nn(.05,.09,.09),veil:nn(.01,.036,.045),sky:nn(.012,.032,.046),moonIs:nn(.17,.255,.29),stars:1.4,haze:.002},dawn:{top:nn(.018,.075,.12),mid:nn(.1,.19,.2),low:nn(1.7,.56,.23),veil:nn(.15,.15,.14),sky:nn(.075,.105,.13),moonIs:nn(.2,.12,.075),stars:.2,haze:.0026}},Ml=new tl(16777215,1),Jh=new ja(16777215,16777215,1),jh=new hs(16751173,0,60,1.4),Qh=new hs(16757866,0,17,1),wl=new hs(16754002,0,26,1.5);jh.position.set(0,4.3,0);Qh.position.set(1.5,12.5,7.5);gs.add(Ml,Ml.target,Jh,jh,Qh,wl);gs.fog=new Ta(0,.005);function Hr(i,e=i,t=0){let[n,s]=[Gm[i],Gm[e]];for(let r of["top","mid","low","veil","sky","moonIs"])on[r].value.copy(n[r]).lerp(s[r],t);for(let r of["stars","haze"])on[r].value=at(n[r],s[r],t);gs.fog.color.copy(on.veil.value),gs.fog.density=on.haze.value*1.9,Jh.color.copy(on.sky.value),Jh.groundColor.copy(on.sky.value).multiplyScalar(.6),Jh.intensity=ko*1.15,Ml.color.copy(on.moonIs.value),Ml.intensity=ko*1.2}function eu(i=-.42,e=-1,t=.66,n=-.8){on.glowTo.value.set(i,0,e).normalize(),on.moonTo.value.set(t,.34,n).normalize(),Ml.position.copy(on.moonTo.value).setY(.55).multiplyScalar(80)}eu();var gf=new Mt(new oi(1500,32,20),di({side:Nn,depthWrite:!1,vertexShader:"varying vec3 way; void main(){ way = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 way; void main(){ vec3 d = normalize(way); vec3 c = heaven(d);
    float g = pow(max(dot(normalize(d.xz), glowTo.xz), 0.), 2.);
    vec2 p = d.xz / (max(d.y, 0.) + .16); float w = soft(p * vec2(2.2, 7.) + vec2(time * .02, 0.) + soft(p * 3.) * 3.);
    float cloud = smoothstep(.47, .66, w) * smoothstep(.0, .06, d.y) * smoothstep(.62, .2, d.y);
    c = mix(c, mix(mid * .75, low * 1.1, g * smoothstep(.42, .0, d.y)), cloud * .55);
    vec2 s = vec2(atan(d.z, d.x) * 90., d.y * 105.); vec2 cell = floor(s); vec4 r = texture2D(noise_, (cell + .5) / 256.); vec2 o = fract(s) - .5 - (r.xy - .5) * .7;
    float star = smoothstep(.11, .0, length(o)) * step(.86, r.z) * (.35 + r.w) * (.75 + .25 * sin(time * (1.5 + r.x * 3.) + r.y * 40.));
    c += vec3(.75, .9, 1.) * star * stars * smoothstep(.06, .4, d.y) * (1. - cloud);
    float m = dot(d, moonTo); vec3 lit = moonIs / (.2 + max(moonIs.r, .1));
    c += lit * (smoothstep(.99935, .9995, m) * (1.7 - .7 * n2(d.xy * 900.)) + pow(max(m, 0.), 700.) * .35 + pow(max(m, 0.), 40.) * .035) * step(.4, stars + .2);
    gl_FragColor = vec4(c, 1.); }`}));gf.frustumCulled=!1;gf.renderOrder=5;function Ab(i,e,t,n){let[s,r]=[[],[]],o=l=>{let c=l/i*2-1;return Math.sign(c)*vl(c)**t*e};for(let l=0;l<=i;l++)for(let c=0;c<=i;c++){let[h,u]=[o(c)+12,o(l)-4];s.push(h,n(h,u),u)}for(let l=0;l<i;l++)for(let c=0;c<i;c++){let h=l*(i+1)+c;r.push(h,h+i+1,h+1,h+1,h+i+1,h+i+2)}let a=new Rt().setAttribute("position",new Ze(s,3)).setIndex(r);return a.computeVertexNormals(),a}var Ym="varying vec3 at_; varying vec3 up_; void main(){ at_ = (modelMatrix * vec4(position, 1.)).xyz; up_ = normal; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",xf=new Mt(Ab(190,175,1.9,wt),di({vertexShader:Ym,fragmentShader:`varying vec3 at_; varying vec3 up_;
  void main(){
    vec3 ray = at_ - cameraPosition; float far = length(ray); ray /= far; vec2 p = at_.xz; float r = length(p);
    // Footprints and packed snow where people walk
    float trod = 0.; if (r < 36.) trod = smoothstep(12.5, 8., r + (soft(p * 1.3) - .47) * 9.) * smoothstep(1.8, 3.4, r) + .55 * smoothstep(3.6, 1., abs(p.y - 7.5 - (soft(p * .3) - .5) * 7.)) * smoothstep(34., 16., abs(p.x));
    trod = min(trod, 1.); float fine = smoothstep(46., 8., far);
    vec2 slope = vec2(0.); if (fine > .01) { vec2 e = vec2(.09, 0.); float h0 = soft(p * 3.1) * .6 + n2(p * 11.) * mix(.05, .2, trod);
    slope = vec2(soft((p + e) * 3.1) * .6 + n2((p + e) * 11.) * mix(.05, .2, trod) - h0, soft((p + e.yx) * 3.1) * .6 + n2((p + e.yx) * 11.) * mix(.05, .2, trod) - h0) / e.x; }
    vec3 n = normalize(normalize(up_) - vec3(slope.x, 0., slope.y) * mix(.1, .22, trod) * fine);
    vec3 snow = mix(vec3(.86, .92, .98), vec3(.62, .60, .60), trod * (.35 + .5 * soft(p * 2.2)));
    vec3 light = sky * (.75 + .5 * n.y) + moonIs * max(dot(n, normalize(vec3(moonTo.x, .55, moonTo.z))), 0.) * 1.2;
    // The carousel throws its light down, and whoever flies in it a shadow that runs over the snow.
    if (ride > .004) { vec3 to = rideAt + vec3(0., 1.2, 0.) - at_; float d2 = dot(to, to); vec3 l = to / sqrt(d2); float shade = 1.;
      if (r < 22.) for (int i = 0; i < ${Xn}; i++) { vec3 s = seats[i] - at_; float a = dot(s, l); if (a > 0. && a * a < d2) { float d = length(s - l * a); shade *= mix(1., smoothstep(.12, .62, d), .72); } }
      light += WARM * ride * (max(dot(n, l), 0.) * .8 + .2) * shade * 27. / (18. + d2 * 1.05); }
    for (int i = 0; i < 6; i++) { if (lamps[i].w < .004) continue; vec3 to = lamps[i].xyz - at_; float d2 = dot(to, to); light += WARM * lamps[i].w * (max(dot(n, to / sqrt(d2)), 0.) * .8 + .2) / (1.2 + d2 * .55); }
    vec3 c = snow * light;
    // Snow glitters where a grain turns to you.
    vec2 g = p * 26.; vec4 q = texture2D(noise_, (floor(g) + .5) / 256.); float turned = fract(q.x * 7. + dot(ray, vec3(9., 5., 7.)) * 1.6);
    c += light * smoothstep(.975, 1., turned) * step(.8, q.y) * smoothstep(.42, .1, length(fract(g) - .5)) * 3.2 * smoothstep(26., 7., far) * (1. - trod * .7);
    c = mix(c, distant(ray), 1. - exp(-far * haze * 1.5));
    gl_FragColor = vec4(c, 1.); }`}));xf.frustumCulled=!1;xf.renderOrder=3;function Rb(){let[i,e]=[260,30],[t,n]=[[],[]];for(let r=0;r<=e;r++)for(let o=0;o<=i;o++){let a=o/i*ko*2,l=130+(r/e)**1.4*620,[c,h]=[Xm(a)*l+12,Wm(a)*l-4],[u,d,f]=[0,1,.0075];for(let p=0;p<5;p++){let x=1-vl(Ni(c*f+p*31+90,h*f+p*17+90)*2-1);u+=x*x*d,d*=.48,f*=2.1}t.push(c,-4+Lt((l-130)/330)*(5+u*52),h)}for(let r=0;r<e;r++)for(let o=0;o<i;o++){let a=r*(i+1)+o;n.push(a,a+1,a+i+1,a+1,a+i+2,a+i+1)}let s=new Rt().setAttribute("position",new Ze(t,3)).setIndex(n);return s.computeVertexNormals(),s}var _f=new Mt(Rb(),di({side:gn,vertexShader:Ym,fragmentShader:`varying vec3 at_; varying vec3 up_;
  void main(){ vec3 ray = at_ - cameraPosition; float far = length(ray); ray /= far; vec3 n = normalize(cross(dFdx(at_), dFdy(at_))); n = normalize(mix(normalize(up_) * sign(up_.y + 1e-3), n * sign(n.y + 1e-3), .45));
    float rock = smoothstep(.80, .52, n.y + (soft(at_.xz * .09 + at_.y * .05) - .47) * .8); vec3 white = mix(vec3(.72, .82, .9), vec3(.10, .13, .15), rock); white = mix(vec3(.05, .085, .085), white, smoothstep(20., 60., at_.y + soft(at_.xz * .13) * 34.));
    vec3 light = sky * 1.1 + moonIs * max(dot(n, normalize(vec3(moonTo.x, .5, moonTo.z))), 0.) * 1.1 + low * max(dot(n, normalize(glowTo + vec3(0., .25, 0.))), 0.) * .1;
    gl_FragColor = vec4(mix(white * light, distant(ray), 1. - exp(-far * haze * .5)), 1.); }`}));_f.frustumCulled=!1;_f.renderOrder=4;function Cb(i){let e=new bn,t=Fn(5);e.pole(.12,.08,1,"#2a211c",{},5);for(let r=0;r<6;r++){let[o,a,l]=[.5+r*.72,1.5-r*.22,1.25],c=new Ua(a,l,11,2),{position:h}=c.attributes;for(let u=0;u<h.count;u++)if(h.getY(u)<-.4){let d=.82+.3*((u*7+r*3)%5)/4;h.setXYZ(u,h.getX(u)*d,h.getY(u)-(d-.9)*.6,h.getZ(u)*d)}c.computeVertexNormals(),e.add(c,(u,d)=>u.y>-.28&&t()>.12?"#dfeaf0":d.y<0?"#0c1a18":t()>.45?"#c3d4db":"#1b3a34",{y:o+l/2,ry:r*1.3})}let n=new dn(e.geometry(),ui({rim:.7}),i),s=new En;for(let r=0,o=0;r<i&&o<6e3;o++){let[a,l]=[t()*ko*2,24+t()**.75*84],[c,h]=[Xm(a)*l+8,Wm(a)*l-4];h>6&&vl(c-h*.25)<26+h*.55||hr(c-_n.x,h-_n.z)<13||h<_n.z&&vl(c-_n.x+(h-_n.z)*.1)<9+(_n.z-h)*.18||hr(c-et.x,h-et.z)<17||hr(c-Hs.x,h-Hs.z)<11||Ni(c*.06,h*.06)<.42||Zm.some(u=>hr(u[0]-c,u[1]-h)<5.5)||(s.position.set(c,wt(c,h)-.15,h),s.rotation.set(0,t()*6,0),s.scale.setScalar(.75+t()*1.1).setY(s.scale.x*(.9+t()*.35)),s.updateMatrix(),n.setMatrixAt(r++,s.matrix),n.count=r)}return n.frustumCulled=!1,n}var Zm=[[-31,-13,.5],[-27,-27,.35],[-9,-31,.1],[-2,-36,-.1],[0,-27,-.15],[-15,-39,.2],[52,-22,-.9],[-37,-23,.7],[-22,-36,.3],[-40,-4,1],[-34,22,2.2],[-24,36,2.6],[-44,12,1.8],[-6,-47,0]],Vm=["#8c5a3c","#a8803f","#6d4a4a","#54706a","#9a6d55","#7c8a86"];function Ib(){let i=new bn,e=new bn,t=Fn(21);for(let[s,[r,o,a]]of Zm.entries()){let[l,c,h,u]=[4.6+t()*1.6,2.8+t()*1.5,5.4+t()*1.6,2.2+t()*.8],d=Vm[s%Vm.length],f=p=>p.at(r,wt(r,o)-.3,o,a,x=>{if(p===i){x.box(l,c,h,d).gable(l,u,h,d,{y:c});for(let g of[-1,1]){let[m,_]=[hr(l/2+.5,u*(1+1/l)),Eb(u,l/2)];x.add(new si(m,.34,h+1,4,1,4),b=>b.y>0?"#e6eef4":"#4a342a",{x:g*(l/2+.45)/2,y:c+u/2+.04,rz:-g*_})}x.box(.6,1.5,.6,"#5b4a45",{x:l*.22,y:c+u*.5,z:-h*.2}).box(.7,.16,.7,"#e6eef4",{x:l*.22,y:c+u*.5+1.5,z:-h*.2});for(let g of[-1,0,1])x.box(.09,c,.06,"#3c2a22",{x:g*(l/2-.04),z:h/2+.02});x.box(l,.1,.07,"#3c2a22",{y:c-.05,z:h/2+.02})}else{for(let[g,m,_]of[[-l/4,1.1,1],[l/4,1.1,1],[0,c+.5,.75]])t()>.18&&x.add(new ei(.8*_,1*_),b=>vl(b.x)<.001?"#000":"#ffb35c",{x:g,y:m+.4,z:h/2+.05});for(let g of[-1,1])t()>.4&&x.add(new ei(.8,1),"#ff9f45",{x:g*(l/2+.03),y:1.5,z:h*.15,ry:g*ko/2})}});f(i),f(e)}let n=new Mt(e.geometry(),new Qn({vertexColors:!0,side:gn}));return[i.mesh(ui({rim:.8})),n]}var[Lb,Pb]=Ib(),Db=Cb(150),Sl=new Eo(new Rt().setAttribute("position",new Ze(Array.from({length:1100*3},()=>mf()),3)),di({transparent:!0,depthWrite:!1,uniforms:{size:{value:800},thick:{value:1}},vertexShader:`uniform float size, thick; varying float on; void main(){ vec3 box = vec3(30., 15., 30.); vec3 p = position * box; float s = fract(position.x * 91. + position.z * 37.);
    p.y -= time * (.55 + s * .5); p.x += sin(time * .5 + s * 30.) * .5 + time * .25; p.z += cos(time * .4 + s * 50.) * .5;
    vec3 c = cameraPosition; vec3 f = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]); c += f * 15.; p = c + mod(p - c + box * .5, box) - box * .5;
    vec4 v = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v; gl_PointSize = clamp(size * .034 * (.5 + s) / -v.z, 1., size * .012); on = smoothstep(1., 4., -v.z) * smoothstep(30., 16., -v.z) * thick * (.3 + .7 * s);
    }`,fragmentShader:"varying float on; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(sky * 3.2 + moonIs * .5 + WARM * ride * .16, smoothstep(.5, .1, d) * on * .62); }"}));Sl.frustumCulled=!1;Sl.renderOrder=8;var bl=class{constructor(e){this.many=e,this.place=new Float32Array(e*4),this.color=new Float32Array(e*3);let t=new Rt;t.setAttribute("position",new Jt(new Float32Array(e*3),3)),this.a=new Jt(this.place,4).setUsage(vi),this.b=new Jt(this.color,3).setUsage(vi),t.setAttribute("place",this.a).setAttribute("tone",this.b),this.mesh=new Eo(t,di({transparent:!0,depthWrite:!1,blending:Yi,uniforms:{size:Sl.material.uniforms.size,dim:{value:1}},vertexShader:"attribute vec4 place; attribute vec3 tone; uniform float size, dim; varying vec3 c; void main(){ c = tone * dim; vec4 v = viewMatrix * vec4(place.xyz, 1.); v.z += .12; gl_Position = projectionMatrix * v; gl_PointSize = c.r + c.g + c.b < .002 ? 0. : clamp(size * projectionMatrix[1][1] * .5 * place.w / -v.z, 1.5, size * .8); c *= exp(-length(v.xyz) * haze * .6); }",fragmentShader:"varying vec3 c; void main(){ float d = max(0., 1. - length(gl_PointCoord - .5) * 2.); gl_FragColor = vec4(c * (pow(d, 3.) * .42 + pow(d, 14.) * 1.3), 1.); }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}set(e,t,n,s,r,o,a,l){this.place.set([t,n,s,r],e*4),this.color.set([o,a,l],e*3)}off(e){this.color[e*3]=this.color[e*3+1]=this.color[e*3+2]=0}send(){this.a.needsUpdate=this.b.needsUpdate=!0}},Kh=class{constructor(e){this.mesh=new dn(new ei(1,1).rotateX(-ko/2),new Gn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,blending:il,premultipliedAlpha:!0,vertexShader:"varying vec2 at; void main(){ at = uv - .5; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 at; void main(){ float d = smoothstep(.5, .05, length(at)); gl_FragColor = vec4(vec3(1. - d * .62), 1.); }"}),e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.instanceMatrix.setUsage(vi),this.m=new ke;for(let t=0;t<e;t++)this.set(t,0,0,0)}set(e,t,n,s,r=s,o){let a=this.m.identity().elements;a[0]=s,a[10]=r,a[12]=t,a[13]=(o??(s?wt(t,n):-50))+.03,a[14]=n,this.mesh.setMatrixAt(e,this.m),this.mesh.instanceMatrix.needsUpdate=!0}};gs.add(gf,_f,xf,Lb,Pb,Db,Sl);function $m({H:i,ratio:e}){Sl.material.uniforms.size.value=i*e}Hr("fair");var{PI:El,sin:yf,cos:vf,max:Jm}=Math;function Nb(){let t=Object.assign(document.createElement("canvas"),{width:384,height:384}).getContext("2d",{willReadFrequently:!0}),n=d=>`rgb(${d},${d},${d})`;t.scale(384/512,384/512),t.fillStyle=n(70),t.fillRect(0,0,512,512),t.lineWidth=10,t.strokeStyle=n(150),t.beginPath(),t.arc(256,256,236,0,El*2),t.stroke(),t.fillStyle=n(165);for(let d=0;d<60;d++){let f=d/60*El*2;t.beginPath(),t.arc(256+vf(f)*219,256+yf(f)*219,6,0,7),t.fill()}let s="\xB7 IMP \xB7 CAESAR \xB7 AVG \xB7";t.font="600 38px Georgia, serif",t.textAlign="center",t.textBaseline="middle",t.fillStyle=n(175),[...s].forEach((d,f)=>{t.save(),t.translate(256,256),t.rotate(((f+.5)/s.length-.5)*El*1.36),t.fillText(d,0,-186),t.restore()});let r=document.createElement("canvas");r.width=r.height=384;let o=r.getContext("2d");o.scale(384/512,384/512);let a=(d,f)=>{o.save(),o.translate(258,282),o.scale(d,d),o.fillStyle=n(f),o.beginPath(),o.moveTo(-58,150),o.bezierCurveTo(-46,112,-58,84,-66,52),o.bezierCurveTo(-98,20,-102,-44,-72,-82),o.bezierCurveTo(-36,-124,34,-124,58,-84),o.bezierCurveTo(68,-66,66,-52,68,-38),o.lineTo(92,4),o.bezierCurveTo(92,14,80,14,72,16),o.lineTo(77,29),o.lineTo(69,37),o.lineTo(75,47),o.bezierCurveTo(70,56,76,66,68,76),o.bezierCurveTo(54,88,34,82,20,80),o.bezierCurveTo(18,108,34,130,62,150),o.closePath(),o.fill(),o.restore()};for(let d=0;d<6;d++)o.filter=`blur(${8-d*1.2}px)`,a(1-d*.03,122+d*17);o.filter="blur(1.5px)",o.strokeStyle=n(150),o.lineWidth=5,o.beginPath(),o.ellipse(238,290,9,15,.2,0,7),o.stroke(),o.strokeStyle=n(135),o.beginPath(),o.moveTo(296,262),o.quadraticCurveTo(306,254,316,264),o.stroke();for(let d=0;d<11;d++){let f=-2.75+d*.235,[p,x]=[252+vf(f)*82,268+yf(f)*78];for(let g of[-1,1])o.save(),o.translate(p,x),o.rotate(f+El/2+g*.55),o.fillStyle=n(236),o.beginPath(),o.ellipse(12,0,19,6.5,0,0,7),o.fill(),o.restore()}for(let d=0;d<26;d++){let f=-3.3+d%13*.17,p=58-Math.floor(d/13)*24;o.beginPath(),o.strokeStyle=n(188),o.lineWidth=5,o.arc(238+vf(f)*p,262+yf(f)*p,8,f,f+4),o.stroke()}t.drawImage(r,0,0,512,512);let l=t.getImageData(0,0,384,384).data,c=new Uint8Array(384*384*4),h=(d,f)=>l[((f+384)%384*384+(d+384)%384)*4];for(let d=0;d<384;d++)for(let f=0;f<384;f++){let p=((383-d)*384+f)*4;c[p]=128+Jm(-127,Math.min(127,(h(f+1,d)-h(f-1,d))*1.7)),c[p+1]=128+Jm(-127,Math.min(127,(h(f,d-1)-h(f,d+1))*1.7)),c[p+2]=h(f,d),c[p+3]=255}let u=new Ii(c,384,384);return Object.assign(u,{minFilter:Us,magFilter:un,generateMipmaps:!0,anisotropy:4,needsUpdate:!0}),u}var Km="vec3 metal(float silver, float worn){ vec3 s = vec3(.83, .85, .86), c = vec3(.80, .29, .13); return mix(c, s, clamp(silver + (worn - .5) * .5 * silver * (1. - silver) * 4., 0., 1.)); }",jm=`vec3 shineOf(vec3 n, vec3 p, vec3 base){ vec3 eye = normalize(cameraPosition - p); vec3 r = reflect(-eye, n); vec3 l = sky * (1.1 + .7 * n.y) * 1.4 + moonIs * (max(dot(n, moonTo), 0.) * .8);
  vec3 seen = heaven(normalize(vec3(r.x, abs(r.y) * .8 + .05, r.z))) * 2.4 + moonIs * pow(max(dot(r, moonTo), 0.), 18.) * 7. + WARM * smoothstep(.2, 1., dot(r, normalize(vec3(-.75, .15, .65)))) * .7 + vec3(.55, .62, .66) * smoothstep(.55, 1., dot(r, normalize(vec3(.35, .75, .55)))) * .9;
  vec3 all_ = l + seen; return base * mix(vec3(dot(all_, vec3(.3, .5, .2))), all_, .25) * 1.15; }`;function Qm(){let i={value:Nb()},e={value:.97},t=new ri(1,1,.13,96,1).rotateX(El/2),n=new Mt(t,di({uniforms:{map:i,silver:e,on:{value:1}},transparent:!0,vertexShader:"varying vec3 rest, at_, up_, side_, high_; void main(){ rest = position; up_ = mat3(modelMatrix) * normal; side_ = mat3(modelMatrix) * vec3(1., 0., 0.); high_ = mat3(modelMatrix) * vec3(0., 1., 0.); at_ = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",fragmentShader:`uniform sampler2D map; uniform float silver, on; varying vec3 rest, at_, up_, side_, high_; ${Km} ${jm}
    void main(){ vec3 n = normalize(up_); vec3 a = normalize(side_), b = normalize(high_); vec2 uv = rest.xy * .5 + .5; vec4 t = texture2D(map, uv); float face = step(.5, abs(normalize(cross(dFdx(rest), dFdy(rest))).z));
      vec2 s = (t.xy - .5) * 2. * face; n = normalize(n - (a * s.x + b * s.y) * 1.5); float worn = soft(rest.xy * 6.); n = normalize(n + (vec3(n2(rest.xy * 70.), n2(rest.yx * 70. + 9.), .5) - .5) * .12);
      float low_ = smoothstep(.45, .2, t.z) * face; vec3 base = metal(silver, worn) * mix(1., .55, low_ * .8) * (.8 + .4 * worn);
      gl_FragColor = vec4(shineOf(n, at_, base), on); }`}));return{mesh:n,silver:e,on:n.material.uniforms.on}}function eg(i){let e=new Float32Array(i).fill(1),t=new ri(.095,.095,.022,16,1);t.setAttribute("silver",new Is(e,1).setUsage(vi));let n=new dn(t,di({vertexShader:"attribute float silver; varying float s_; varying vec3 at_, up_; void main(){ s_ = silver; mat4 m = modelMatrix * instanceMatrix; up_ = mat3(m) * normal; at_ = (m * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",fragmentShader:`varying float s_; varying vec3 at_, up_; ${Km} ${jm} void main(){ vec3 c = metal(s_, .5); if (s_ > 1.5) c = vec3(1., .72, .28); vec3 l = vec3(0.); for (int i = 0; i < 6; i++) { vec3 to = lamps[i].xyz - at_; l += WARM * lamps[i].w * .5 / (1.2 + dot(to, to) * .55); } gl_FragColor = vec4(shineOf(normalize(up_), at_, c) + c * l, 1.); }`}),i);n.frustumCulled=!1,n.instanceMatrix.setUsage(vi);let s=Fn(3),r=Array.from({length:i},()=>({at:ue(0,-99,0),v:ue(),turn:new mt,spin:ue(s()-.5,s()-.5,s()-.5).normalize(),speed:0,floor:0,is:"gone"})),o=new ke,a=new mt,l=ue(1,1,1),c=new mt;return{mesh:n,all:r,silver:e,landed:0,throw(h,u,d,f,p){Object.assign(r[h],{floor:f,is:"flies",speed:6+s()*8}).at.copy(u),r[h].v.copy(d),e[h]=p,t.attributes.silver.needsUpdate=!0},lay(h,u,d,f="held"){r[h].at.copy(u),r[h].is=f,r[h].turn.setFromAxisAngle(ue(1,0,0),f==="held"?1.2:.1),e[h]=d,t.attributes.silver.needsUpdate=!0},clear(){for(let h of r)h.is="gone"},step(h){this.landed=0,r.forEach((u,d)=>{if(u.is==="gone")return void n.setMatrixAt(d,o.makeScale(0,0,0));u.is==="flies"&&(u.v.y-=9.81*h,u.at.addScaledVector(u.v,h),u.turn.premultiply(a.setFromAxisAngle(u.spin,u.speed*h)),u.at.y<u.floor&&(u.at.y=u.floor,this.landed++,u.is="lies",c.setFromAxisAngle(ue(u.spin.x,0,u.spin.z).normalize(),.12+s()*.35),u.turn.copy(c))),n.setMatrixAt(d,o.compose(u.at,u.turn,l))}),n.instanceMatrix.needsUpdate=!0}}}var{sin:Ho,cos:Mf,tan:Ub,PI:bf,max:wf}=Math,tu=new G;function tg(i,e){let t=()=>i.isTall?[.17,.72]:i.H<500?[.12,.66]:[.1,.71],n={at:new G,yaw:0,pitch:0,far:10,shift:0,fov:34},s={name:void 0,k:1},r=0,o=l=>{let{at:c,yaw:h=0,pitch:u=8,wide:d,high:f,fov:p=30,zone:x}=e[l](i),[g,m]=x??t(),_=Ub(p*bf/360)*2,b=wf(f/((m-g)*_),d/(.94*_*(i.W/i.H)));return{at:new G(...c),yaw:h*bf/180,pitch:u*bf/180,far:b,shift:1-(g+m),fov:p}};return{get name(){return s.name},get k(){return s.k},look(l,c=0,h=Ei){s={name:l,k:c?0:1,ease:h,from:c?{...n,at:n.at.clone()}:void 0};let u=s;return c?i.during(c,d=>u.k=d):void 0},shake(l){r=wf(r,l)},step(l,c){if(!s.name)return;let h=o(s.name),u=s.ease(s.k),{from:d}=s;if(d&&s.k<1){n.at.lerpVectors(d.at,h.at,u);for(let g of["yaw","pitch","shift","fov"])n[g]=at(d[g],h[g],u);n.far=Math.exp(at(Math.log(d.far),Math.log(h.far),u))}else Object.assign(n,h);r*=Math.exp(-l*4);let f=Pn?0:1,p=n.yaw+Ho(c*.23)*.007*f,x=n.pitch+Ho(c*.31+1)*.004*f;tn.position.set(n.at.x+Ho(p)*Mf(x)*n.far,n.at.y+Ho(x)*n.far,n.at.z+Mf(p)*Mf(x)*n.far),tn.position.y=wf(tn.position.y,wt(tn.position.x,tn.position.z)+.7),tn.lookAt(n.at),tn.position.x+=Ho(c*43)*r*.05*f,tn.position.y+=Ho(c*37+1)*r*.05*f,tn.fov=n.fov,tn.aspect=i.W/i.H,tn.near=Xt(n.far*.05,.05,1),tn.updateProjectionMatrix(),tn.projectionMatrix.elements[9]=-n.shift,tn.projectionMatrixInverse.copy(tn.projectionMatrix).invert(),tn.updateMatrixWorld()},on(l,c){return tu.copy(l).project(tn),{x:(tu.x*.5+.5)*i.W,y:(.5-tu.y*.5)*i.H,size:c,isBehind:tu.z>1}}}}var ig={stick:!1},ng=[{who:"nora"},{seed:43,child:!0},{who:"elif"},{seed:61},{who:"amara"},{seed:18},{who:"jonas"},{seed:47,child:!0},{who:"ida"},{seed:25},{who:"yuki"},{seed:72}];function sg(i){let e=ng.map(s=>{let r=Yh({detail:.6,props:!1,look:ig,...s});return r.small=r.height/1.68,i.add(r.group),r}),t=Yh({who:"tomas",detail:.6});i.add(t.group);let n=Object.fromEntries([...e,t].filter(({who:s})=>s).map(s=>[s.who,s]));return{all:e,baker:t,...n,children:e.filter((s,r)=>ng[r].child)}}function Tl(i,e,t,n,s="stand"){return i.group.position.set(e,wt(e,t),t),i.group.rotation.set(0,n,0),i.pose(s),i}function nu(i,e,{seed:t=200,kinds:n=6,detail:s=.32,lanterns:r=!1}={}){let o=Fn(t),a=[],l=Array.from({length:n},(x,g)=>{let m=Yh({seed:t+g*13,detail:s,child:g===n-1,props:!1,look:ig});r&&(m.lantern.visible=!0),m.pose(e,1,{seconds:.01});for(let L=0;L<24;L++)m.update(.1);m.group.updateMatrixWorld(!0);let{mesh:_}=m,b=_.geometry,M=b.attributes.position.count,E=new Rt,S=new Float32Array(M*3),y=ue();for(let L=0;L<M;L++)_.getVertexPosition(L,y),S.set([y.x,y.y,y.z],L*3);E.setAttribute("position",new Jt(S,3)).setAttribute("color",b.attributes.color.clone()).setIndex([...b.index.array.slice(0,Math.min(b.index.count,b.drawRange.count))]),E.computeVertexNormals();let T=m.lantern.position(ue());return m.dispose(),{body:E,lamp:T}}),c=new $t,h=ui({rim:2.4,carve:.35}),u=new ke,d=new mt,f=l.map(()=>[]);i.forEach((x,g)=>f[g%n].push(x));let p=new Ye;return f.forEach((x,g)=>{if(!x.length)return;let m=new dn(l[g].body,h,x.length);x.forEach(([_,b,M,E=1],S)=>{u.compose(ue(_,wt(_,b),b),d.setFromAxisAngle(ue(0,1,0),M),ue(E,E,E)),m.setMatrixAt(S,u),m.setColorAt(S,p.setHSL(o(),.3,.62+o()*.3)),r&&a.push(l[g].lamp.clone().applyMatrix4(u))}),m.frustumCulled=!1,c.add(m)}),{group:c,lamps:a,places:i}}function rg(i,e){let t=new Set,s={isLow:()=>i.H<500&&!i.isTall,add(r,o,a=""){let l=Object.assign(document.createElement("div"),{className:`name ${a}`}),[c,h,u]=["b","i","small"].map(f=>document.createElement(f));l.append(c,h,u),document.body.append(l);let d={box:l,put:r,say:o,b:c,bar:h,small:u,isGone:!1};return t.add(d),s.lay(),requestAnimationFrame(()=>requestAnimationFrame(()=>d.isGone||l.classList.add("shown"))),d},drop(...r){for(let o of r.flat())!o||o.isGone||(o.isGone=!0,o.box.classList.remove("shown"),setTimeout(()=>(o.box.remove(),t.delete(o)),500))},clear(){for(let r of t)r.isGone=!0,r.box.remove(),t.delete(r)},lay(){for(let r of t){let{b:o="",small:a="",bar:l}=r.say();r.text!==o+a&&(r.text=o+a,r.b.textContent=o,r.small.textContent=a,r.small.hidden=!a,r.half=0),r.bar.hidden=l===void 0,l!==void 0&&r.bar.style.setProperty("--is",Xt(l,0,1.6).toFixed(3)),r.half||=r.box.offsetWidth/2+8,r.high||=r.box.offsetHeight/2+8;let{x:c,y:h}=r.put();r.box.style.transform=`translate(${Xt(c,r.half,Math.max(r.half,i.W-r.half)).toFixed(1)}px, ${Math.max(h,r.high).toFixed(1)}px) translate(-50%, -50%)`}},at:(r,o=0,a=0)=>()=>{let l=e.on(typeof r=="function"?r():r),c=Math.min(i.W,i.H)/800;return{x:l.x+o*c,y:l.y+a*c}},spot:(r,o)=>()=>({x:i.W*r,y:i.H*o})};return s}var og=44,{sin:iu,PI:ag}=Math;function Fb(){let i=Object.assign(document.createElement("canvas"),{width:128,height:72}),e=i.getContext("2d");e.fillStyle="#fff4d8",e.fillRect(0,0,128,72),e.strokeStyle="#8c6a34",e.lineWidth=5,e.strokeRect(6,6,116,60),e.beginPath(),e.ellipse(64,36,19,21,0,0,7),e.stroke(),e.fillStyle="#b08a4c";for(let n of[14,90])for(let s=0;s<3;s++)e.fillRect(n,20+s*13,24,5);let t=new Pa(i);return t.colorSpace=Jn,t}function lg(){let i=new ei(.5,.28,6,1),{position:e}=i.attributes;for(let d=0;d<e.count;d++)e.setZ(d,iu((e.getX(d)/.5+.5)*ag*2)*.035);let t=new dn(i,new Qn({map:Fb(),side:gn}),og);t.setColorAt(0,new Ye),t.frustumCulled=!1,t.instanceMatrix.setUsage(vi);let n=Array.from({length:og},()=>({is:!1,at:ue(),trail:[ue(),ue(),ue()]})),[s,r]=[ue(),ue()],o=new ke,a=new mt,l=ue(0,0,1),c=new ke().makeScale(0,0,0),h=0;return{mesh:t,all:n,get flying(){return n.filter(d=>d.is).length},fly({from:d,to:f,long:p=1.3,arc:x=2,size:g=1,fades:m=!1,warm:_=1,done:b=()=>{}}){let M=n.find(E=>!E.is);if(!M)return void b();Object.assign(M,{is:!0,from:d,to:f,long:p,arc:x,size:g,fades:m,warm:_,done:b,t:0,luck:h++*.618%1}),d(M.at);for(let E of M.trail)E.copy(M.at);return M},clear(){for(let d of n)d.is=!1},step(d,f,p){n.forEach((x,g)=>{let m=p+g*4;if(!x.is){t.setMatrixAt(g,c);for(let S=0;S<4;S++)f.off(m+S);return}x.t+=d/x.long;let _=Xt(x.t),b=at(_,Lt(_),.7);x.at.lerpVectors(x.from(s),x.to(r),b),x.at.y+=x.arc*4*b*(1-b),x.at.x+=iu(_*ag)*(x.luck-.5)*1.6,x.trail[0].lerp(x.at,1-Math.exp(-d*16)),x.trail[1].lerp(x.trail[0],1-Math.exp(-d*16)),x.trail[2].lerp(x.trail[1],1-Math.exp(-d*16));let M=Lt(_*9)*(x.fades?Lt((1-_)*5):1)*x.size;a.copy(tn.quaternion).multiply(new mt().setFromAxisAngle(l,iu(x.t*7+x.luck*9)*.4)),t.setMatrixAt(g,o.compose(x.at,a,s.setScalar(Math.max(.001,M)*(1+iu(x.t*9+x.luck*5)*.06))));let E=M*x.warm;t.instanceColor.setXYZ(g,.35+1.9*E,.3+1.35*E,.24+.72*E),f.set(m,x.at.x,x.at.y,x.at.z,1.9,.75*E,.4*E,.13*E),x.trail.forEach((S,y)=>f.set(m+1+y,S.x,S.y,S.z,1-y*.22,(.42-y*.12)*E,(.2-y*.06)*E,.05*E)),x.t>=1&&(x.is=!1,x.done())}),t.instanceMatrix.needsUpdate=t.instanceColor.needsUpdate=!0}}}var{sin:yn,cos:Rn,PI:qn,hypot:Ob,abs:Ef,max:cg,min:su}=Math,ru=6.35,_s=3.35,Go=4.95,Mi=96,Ui=56,ou="#b3241f",Al="#f2dfb6",fi="#d99a35",hg="#0e5a55",ug="#3a1512";function Bb(){let i=new bn;i.turned([[0,0],[2.7,0],[2.7,.16],[2.35,.16],[2.35,.34],[2,.34],[2,.52],[0,.52]],48,(e,t)=>t.y>.5?"#9a6a4a":"#7a2b20");for(let e=0;e<24;e++){let t=e/24*qn*2;i.box(.34,.12,.03,e%2?fi:Al,{x:yn(t)*2.36,y:.2,z:Rn(t)*2.36,ry:t})}return i.mesh()}function zb(){let i=new bn,e=16,t=(o,a,l=e)=>c=>Math.floor((Math.atan2(c.x,c.z)/(qn*2)+1.0001)%1*l)%2?o:a,n=new cs([[.92,.52],[.92,.75],[.8,.86],[.74,1.4],[.6,2.6],[.58,3.5],[.7,4.3],[1.05,5],[1.75,5.65],[2.7,6.05],[3.5,6.2]].map(([o,a])=>new fe(o,a)),e*2).toNonIndexed();n.computeVertexNormals(),i.add(n,(o,a,l)=>{let c=n.attributes.position,h=Math.floor(l/6)*6,[u,d]=[0,0];for(let f=0;f<6;f++)u+=c.getX(h+f),d+=c.getZ(h+f);return o.y<.8?fi:t(o.y>4.9?hg:ou,Al)(ue(u,0,d))});for(let[o,a,l]of[[.94,.78,.05],[.79,1.5,.035],[.62,3,.035],[.8,4.45,.05],[1.35,5.35,.045]])i.add(new ai(o,l,6,40),fi,{y:a,rx:qn/2});for(let o=0;o<8;o++){let a=(o+.5)/8*qn*2;i.add(new oi(.17,10,8),"#bfe0de",{x:yn(a)*.63,y:2.25,z:Rn(a)*.63,ry:a,s:[1,1.7,.3]}).add(new ai(.18,.03,5,18),fi,{x:yn(a)*.67,y:2.25,z:Rn(a)*.67,ry:a,s:[1,1.7,1]})}for(let o=0;o<Xn;o++){let a=o/Xn*qn*2;i.box(.12,.16,2.9,ug,{x:Rn(a)*2.35,y:6.2,z:yn(a)*2.35,ry:qn/2-a}).add(new oi(.1,8,6),fi,{x:Rn(a)*_s,y:6.28,z:yn(a)*_s})}let s=3.98;for(let o=0;o<e;o++){let a=(o+.5)/e*qn*2,l=2*s*Math.tan(qn/e)*.985,c=new ls;c.moveTo(-l/2,.12).quadraticCurveTo(0,-.32,l/2,.12).lineTo(l/2,.86).bezierCurveTo(l*.32,.88,l*.24,1.34,0,1.36).bezierCurveTo(-l*.24,1.34,-l*.32,.88,-l/2,.86).lineTo(-l/2,.12);let h=new Ps(c,{depth:.07,bevelEnabled:!0,bevelSize:.035,bevelThickness:.03,bevelSegments:1,curveSegments:8}),u={x:yn(a)*s,y:6.12,z:Rn(a)*s,ry:a};i.add(h,(d,f)=>Ef(f.z)<.8?fi:o%2?ou:Al,u),i.add(new Ir(.3,20),o%2?Al:hg,{...u,x:yn(a)*(s+.12),z:Rn(a)*(s+.12),y:6.72}),i.add(new ai(.3,.035,5,22),fi,{...u,x:yn(a)*(s+.12),z:Rn(a)*(s+.12),y:6.72});for(let d of[0,1,2,3].map(f=>f*qn/4))i.add(new qa(.2),o%2?ou:fi,{...u,x:yn(a)*(s+.13),z:Rn(a)*(s+.13),y:6.72,rz:d,s:[.42,1,.1]})}i.add(new Ya(3.3,4,48),ug,{y:6.2,rx:qn/2});let r=new cs([[3.95,0],[3,.42],[2,.98],[1.1,1.68],[.45,2.45],[.22,2.9]].map(([o,a])=>new fe(o,a)),e*2,qn/e/1).toNonIndexed();return r.computeVertexNormals(),i.add(r,(o,a,l)=>{let c=r.attributes.position,h=Math.floor(l/6)*6,[u,d]=[0,0];for(let f=0;f<6;f++)u+=c.getX(h+f),d+=c.getZ(h+f);return t(ou,Al)(ue(u,0,d))},{y:7.02}),i.add(new oi(.27,14,10),fi,{y:10.02}).pole(.05,.02,.75,fi,{y:10.2},6),i.mesh(ui({rim:1,material:{side:gn}}))}function kb(){let i=new bn;i.box(.56,.05,.46,"#a3271f",{y:-.06,z:.02}).box(.6,.05,.05,fi,{y:-.07,z:.26}),i.box(.56,.42,.045,"#a3271f",{y:.02,z:-.24}).box(.6,.06,.06,fi,{y:.42,z:-.24});for(let e of[-1,1])i.box(.045,.05,.5,fi,{x:e*.3,y:.24}).box(.045,.32,.045,fi,{x:e*.3,y:-.04,z:.2});return i.geometry()}function Hb(){let i=new bn;return i.turned([[0,0],[.2,0],[.235,.05],[.235,.3],[.2,.37],[.1,.4],[.075,.46],[0,.47]],16,"#4a4f57"),i.add(new ai(.075,.022,6,14),"#6a7078",{y:.53}),i.add(new ai(.237,.014,5,20),"#8b929b",{y:.17,rx:qn/2}),i.pole(.012,.012,.25,"#777d86",{y:.58},5),i.geometry()}var Gt=ue(),xs=ue(),Gr=ue(),Sf=new ke,QE=new mt;function dg(){let i=new $t,e=zb(),t=new dn(kb(),ui(),Xn),n=new dn(Hb(),ui({rim:2.4}),Xn),s=40,r=new dn(new ai(.036,.0105,4,7).scale(.72,1.5,1),new er({color:"#b9bfc4"}),Xn*2*s),o=new dn(new Ds(.085,1),new Qn,Mi);o.setColorAt(0,new Ye);for(let d of[t,n,r,o])d.frustumCulled=!1,d.instanceMatrix.setUsage(vi);i.add(Bb(),e,t,n,r,o);let a=Fn(12),l=Array.from({length:Xn},(d,f)=>{let p=f/Xn*qn*2,x=ue(Rn(p)*_s,ru-Go,yn(p)*_s);return{a:p,at:x,was:x.clone(),top:ue(),twist:0,spin:0,goal:0,basis:new ke,turn:new mt,rider:void 0,luck:a()}}),c=d=>Array.from({length:d},(f,p)=>p).sort((f,p)=>f*.618034%1-p*.618034%1),h=[];for(let d of c(Ui)){let f=(d+.5)/Ui*qn*2;h.push([f,4.2,d%2?7.14:6.1])}for(let d of c(Mi-Ui)){let f=(d%8/8+.0625)*qn*2,p=Math.floor(d/8)/4;h.push([f,at(3.4,.75,p),at(7.45,9.35,p**1.5)])}let u={group:i,seats:l,links:r,debts:n,chairs:t,angle:0,speed:0,drag:.2,brake:0,air:.16,firm:0,lit:new Float32Array(Mi),flash:new Float32Array(Mi),money:0,bump:0,knocks:[],push(d){u.speed=cg(0,u.speed+d),u.bump=su(1.4,u.bump+Ef(d)*4)},bulb(d,f=ue()){let[p,x,g]=h[d];return f.set(Rn(p+u.angle)*x,g,yn(p+u.angle)*x)},under:d=>Math.floor(h[d][0]/(qn*2)*Xn)%Xn,step(d,f){let p=Math.ceil(d*120),x=d/p;u.knocks.length=0;for(let g=0;g<p;g++){u.speed=cg(0,u.speed-(u.speed*u.drag+u.brake)*x),u.angle+=u.speed*x;let m=Math.exp(-u.air*x);for(let _ of l){let b=_.a+u.angle;_.top.set(Rn(b)*_s,ru,yn(b)*_s);let{at:M,was:E}=_,[S,y,T]=[M.x,M.y,M.z];M.x+=(S-E.x)*m,M.y+=(y-E.y)*m-9.81*x*x,M.z+=(T-E.z)*m,E.set(S,y,T)}for(let _=0;_<Xn;_++){let[b,M]=[l[_],l[(_+1)%Xn]];Gt.subVectors(M.at,b.at);let E=Gt.length();if(E<1.18){Gt.multiplyScalar((1.18-E)/E*.5),b.at.sub(Gt),M.at.add(Gt);let S=(1.18-E)*60;S>.35&&u.knocks.push(su(1,S)),b.spin+=S*.5*(b.luck-.35),M.spin-=S*.5*(M.luck-.35)}}for(let _ of l)Gt.subVectors(_.at,_.top).setLength(Go),_.at.copy(_.top).add(Gt),_.spin+=(-(_.twist-_.goal)*at(1.5,3.4,u.firm)-_.spin*at(.42,2.2,u.firm))*x,_.twist+=_.spin*x}u.bump*=Math.exp(-d*3.2);for(let g=0;g<Mi;g++)u.flash[g]*=Math.exp(-d*3.5);u.shape(f)},shape(d=0){e.rotation.y=-u.angle;let f=0;for(let[g,m]of l.entries()){let _=m.a+u.angle;Gt.subVectors(m.top,m.at).normalize(),xs.set(-yn(_),0,Rn(_)),xs.addScaledVector(Gt,-xs.dot(Gt)).normalize(),Gr.crossVectors(Gt,xs);let b=Rn(m.twist),M=yn(m.twist),E=xs.clone().multiplyScalar(b).addScaledVector(Gr,M),S=ue().crossVectors(Gt,E);m.basis.makeBasis(S,Gt,E),m.turn.setFromRotationMatrix(m.basis),m.up=m.up?m.up.copy(Gt):Gt.clone(),t.setMatrixAt(g,Sf.copy(m.basis).setPosition(m.at)),n.setMatrixAt(g,Sf.copy(m.basis).setPosition(m.at.x-Gt.x*.94-E.x*.12,m.at.y-Gt.y*.94-E.y*.12,m.at.z-Gt.z*.94-E.z*.12)),on.seats.value[g].copy(m.at).addScaledVector(Gt,.35);let y=su(1,Ef(m.twist)/3);for(let T of[-1,1])for(let L=0;L<s;L++){let I=(L+.5)/s,F=m.twist*(1-I),N=.3*T*(1-y*4*I*(1-I)*.86),[U,P]=[Rn(F)*N,yn(F)*N],C=.24+I*(Go-.24),[X,k]=L%2?[Gr,xs]:[xs,Gr],z=r.instanceMatrix.array,W=f++*16;z[W]=X.x,z[W+1]=X.y,z[W+2]=X.z,z[W+3]=0,z[W+4]=Gt.x,z[W+5]=Gt.y,z[W+6]=Gt.z,z[W+7]=0,z[W+8]=k.x,z[W+9]=k.y,z[W+10]=k.z,z[W+11]=0,z[W+12]=m.at.x+Gt.x*C+Gr.x*U-xs.x*P,z[W+13]=m.at.y+Gt.y*C+Gr.y*U-xs.y*P,z[W+14]=m.at.z+Gt.z*C+Gr.z*U-xs.z*P,z[W+15]=1}if(m.rider){let{group:T}=m.rider;T.position.copy(m.at).addScaledVector(Gt,-.46*(m.rider.small??1)).addScaledVector(E,-.06),T.quaternion.copy(m.turn)}}let p=0;for(let g=0;g<Mi;g++){let m=u.lit[g];p+=m,u.bulb(g,Gt);let _=g<Ui?1:.8*Lt(m*3);o.setMatrixAt(g,Sf.makeScale(_,_,_).setPosition(Gt));let b=m*(.94+.06*yn(d*9+g*2.7))+u.flash[g]*1.6;o.instanceColor.setXYZ(g,.05+b*3.4,.035+b*2.1,.03+b*.95)}u.money=p;for(let g of[t,n,r,o])g.instanceMatrix.needsUpdate=!0;o.instanceColor.needsUpdate=!0;let x=(su(p,100)/Ui)**.75*(1+u.bump*.12);return on.ride.value=x*1.15,jh.intensity=x*50,Qh.intensity=x*13,u},settle(d,f=u.angle){Object.assign(u,{speed:d,angle:f});let p=0;for(let x=0;x<60;x++)p=at(p,Math.atan(d*d*(_s+Go*yn(p))/9.81),.4);for(let x of l){let g=x.a+f,m=_s+Go*yn(p);x.at.set(Rn(g)*m,ru-Go*Rn(p),yn(g)*m);let _=g-d/120;x.was.set(Rn(_)*m,x.at.y,yn(_)*m),x.top.set(Rn(g)*_s,ru,yn(g)*_s),x.twist=x.spin=x.goal=0}u.lean=p},fill(d){for(let f=0;f<Mi;f++)u.lit[f]=f<d?1:0},get reach(){return l.reduce((d,{at:f})=>d+Ob(f.x,f.z),0)/Xn}};return u.settle(0),u.shape(),u}var{sin:hu,cos:Tf,PI:ur,hypot:fg,abs:pg,max:Cl,min:Rl,floor:sT}=Math,Vr=4.9,[an,ii]=[72,56],Vo=ue(0,Vr*.46,0);function au(i,e,t=ue()){let n=at(1.18,.62,Lt(e*.95))*(1+.1*hu(e*5+.6))*(e>.9?Math.sqrt(Cl(0,1-((e-.9)/.1)**2*.985)):1),[s,r]=[hu(i),Tf(i)],o=1+(Ni(s*1.6+20,r*1.6+e*2.4+5)-.5)*.34+(Ni(s*5+60,r*5+e*9+5)-.5)*.1,a=1/(Math.abs(s)**3+Math.abs(r)**3)**(1/3);return t.set(s*n*o*at(1,a,.55)*1.04+(e-.3)*.16,e*Vr-.35,r*n*o*at(1,a,.55)*.74)}var lu="float grain(vec3 p){ return soft(p.xy * 7. + p.z * 5.) * .6 + n2(p.zy * 60. + p.x * 40.) * .25 + n2(p.xy * 21.) * .15; }",cu=`vec3 lit(vec3 n, vec3 p){ vec3 l = sky * (.8 + .6 * n.y) + moonIs * (max(dot(n, moonTo), 0.) * 1.6 + pow(max(dot(n, moonTo) * .5 + .5, 0.), 2.) * .25);
  vec3 eye = normalize(cameraPosition - p); l += moonIs * pow(1. - max(dot(n, eye), 0.), 3.) * 1.3 * smoothstep(-.3, .6, dot(n, moonTo));
  for (int i = 0; i < 6; i++) { vec3 to = lamps[i].xyz - p; float d2 = dot(to, to); l += WARM * lamps[i].w * (max(dot(n, to / sqrt(d2)), 0.) * .8 + .15) / (1.2 + d2 * .55); }
  vec3 to = rideAt - p; float d2 = dot(to, to); return l + WARM * ride * max(dot(n, to / sqrt(d2)), 0.) * 26. / (16. + d2); }`;function mg(){let i=new $t;i.position.set(_n.x,wt(_n.x,_n.z),_n.z);let e={open:{value:0},hollow:{value:0},shine:{value:1},knock:{value:new vt(0,0,0,0)},crack:{value:0},cut:{value:0}},t=Fn(41),n=[];for(let N=0;N<11;N++)n.push([(N*2.4+t())%(ur*2),.08+N/11*.88]);let s=(N,U)=>{let[P,C,X]=[0,9,9];return n.forEach(([k,z],W)=>{let $=pg(N-k)%(ur*2);$=Rl($,ur*2-$);let ce=fg($*.95,(U-z)*Vr*.86)+(Ni(N*3+W,U*16)-.5)*.35;ce<C?[X,C,P]=[C,ce,W]:ce<X&&(X=ce)}),[P,X-C]},r=(N,U)=>{let P=N%an,C=U>0&&U<ii?.72:0;return au((N+(Ni(P*.9+3,U*.9+70)-.5)*C*2)/an*ur*2,(U+(Ni(P*.9+40,U*.9+7)-.5)*C*2)/ii)},o=n.map(()=>({outside:[],up:[],edge:[],inner:[]})),[a,l]=[[],[]];for(let N=0;N<ii;N++)for(let U=0;U<an;U++){let[P]=s((U+.5)/an*ur*2,(N+.5)/ii);a.push(P)}for(let N=0;N<=ii;N++)for(let U=0;U<=an;U++){let P=0,C=a[Cl(0,Rl(ii-1,N))*an+U%an];for(let[X,k]of[[-1,0],[0,-1],[-1,-1]]){let z=Cl(0,Rl(ii-1,N+k));a[z*an+(U+X+an)%an]!==C&&(P=1)}l.push(P)}let c=new Rt;{let N=[],U=[];for(let P=0;P<=ii;P++)for(let C=0;C<=an;C++){let X=r(C,P);N.push(X.x,X.y,X.z)}for(let P=0;P<ii;P++)for(let C=0;C<an;C++){let X=P*(an+1)+C;U.push(X,X+1,X+an+1,X+1,X+an+2,X+an+1)}c.setAttribute("position",new Ze(N,3)).setIndex(U),c.computeVertexNormals()}let h=c.attributes.normal,u=.86,d=N=>N.clone().sub(Vo).multiplyScalar(u).add(Vo);for(let N=0;N<ii;N++)for(let U=0;U<an;U++){let P=a[N*an+U],{outside:C,up:X,edge:k,inner:z}=o[P],W=[[U,N],[U+1,N],[U,N+1],[U+1,N+1]],$=W.map(([_e,Ue])=>r(_e,Ue)),ce=W.map(([_e,Ue])=>{let we=Ue*(an+1)+_e;return ue(h.getX(we),h.getY(we),h.getZ(we))}),Me=W.map(([_e,Ue])=>l[Ue*(an+1)+_e]),Ve=(_e,Ue,we)=>{for(let ze of[0,1,2,1,3,2])C.push(_e[ze].x,_e[ze].y,_e[ze].z),X.push(Ue[ze].x,Ue[ze].y,Ue[ze].z),k.push(we?0:Me[ze]),z.push(we)};Ve($,ce,0);let ee=$.map(d);Ve([ee[1],ee[0],ee[3],ee[2]],[ce[1],ce[0],ce[3],ce[2]].map(_e=>_e.clone().negate()),1);let ve=(_e,Ue,we,ze)=>{let Ft=N+ze;if((Ft<0||Ft>=ii?P:a[Ft*an+(U+we+an)%an])===P)return;let je=ue().crossVectors($[Ue].clone().sub($[_e]),ee[_e].clone().sub($[_e])).normalize();Ve([$[_e],$[Ue],ee[_e],ee[Ue]],[je,je,je,je],1)};ve(0,1,0,-1),ve(2,3,0,1),ve(0,2,-1,0),ve(1,3,1,0)}let f=di({side:gn,uniforms:e,vertexShader:"attribute float edge; attribute float inner; varying vec3 rest, at_, up_; varying float edge_, inner_; void main(){ rest = position; edge_ = edge; inner_ = inner; at_ = (modelMatrix * vec4(position, 1.)).xyz; up_ = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",fragmentShader:`uniform float open, hollow, shine, crack, cut; uniform vec4 knock; varying vec3 rest, at_, up_; varying float edge_, inner_; ${lu} ${cu}
    void main(){
      // The front opens for the eye: everything before the middle steps aside, from the heart of the stone outwards.
      float away = length((rest - vec3(.0, ${Vo.y.toFixed(3)}, 0.)) * vec3(1.5, .62, 0.)) + (soft(rest.xy * 9.) - .47) * .5;
      if (cut > .5 && rest.z > 0. && away < open * 2.3) discard;
      vec3 n = normalize(up_) * (gl_FrontFacing ? 1. : -1.); vec3 p = rest;
      float g = grain(p); vec2 e = vec2(.012, 0.); vec3 b = vec3(grain(p + e.xyy) - g, grain(p + e.yxy) - g, grain(p + e.yyx) - g) / e.x; n = normalize(n - b * .055);
      vec3 c = mix(vec3(.20, .215, .225), vec3(.42, .43, .42), g) * (.62 + .75 * smoothstep(.3, .62, soft(p.xy * 2.1 + p.z)));
      // Lichen, and snow on every ledge
      c = mix(c, vec3(.38, .36, .17), smoothstep(.56, .63, soft(p.zy * 3.7 + 9.)) * .6 * (1. - inner_));
      c = mix(c, vec3(.84, .9, .96), smoothstep(.42, .72, n.y + (g - .5) * .5) * (1. - inner_));
      // Veins of gold
      c = mix(c, vec3(1., .66, .24), smoothstep(.03, .006, abs(soft(p.xy * vec2(1.5, 1.1) + p.z * 1.2 + 20.) - .48)) * .8 * (1. - inner_));
      if (inner_ > .5) c = mix(vec3(.13, .075, .055), vec3(.30, .13, .07), g);
      vec3 light = lit(n, at_);
      c *= light;
      if (inner_ > .5) c *= .8;
      float line = smoothstep(1. - crack * .75, 1., edge_ + (g - .5) * .5); c *= 1. - line * .95 * step(.001, crack);
      // Where the light of the inside breaks through the edge of the opening
      float rim = smoothstep(.16, .0, away - open * 2.3) * step(0., rest.z) * cut * step(.01, open); c += vec3(1., .74, .38) * rim * .5 * shine * (1. - hollow * .8);
      float d = length(rest - knock.xyz); c += vec3(1., .82, .55) * knock.w * (exp(-d * d * 60.) * .8 + exp(-pow((d - (1. - knock.w) * 1.4) * 9., 2.)) * .22);
      gl_FragColor = vec4(mix(c, distant(normalize(at_ - cameraPosition)), 1. - exp(-length(at_ - cameraPosition) * haze)), 1.); }`}),p=o.map(({outside:N})=>{let U=ue();for(let P=0;P<N.length;P+=3)U.add(ue(N[P],N[P+1],N[P+2]));return U.multiplyScalar(3/N.length)}),x=o.map(({outside:N,up:U,edge:P,inner:C},X)=>{let k=new Rt;k.setAttribute("position",new Ze(N,3)).setAttribute("normal",new Ze(U,3)).setAttribute("edge",new Ze(P,1)).setAttribute("inner",new Ze(C,1));let z=new Mt(k,f);z.matrixAutoUpdate=!1,i.add(z);let W=0;for(let $=0;$<N.length;$+=3)W=Cl(W,fg(N[$]-p[X].x,N[$+1]-p[X].y,N[$+2]-p[X].z));return{mesh:z,home:p[X],at:p[X].clone(),v:ue(),turn:new mt,spin:ue(),reach:W,rests:!1}}),g=new Rt;{let[N,U,P]=[[],[],[]],C=[];for(let k=0;k<=ii;k++)C.push(au(ur/2,k/ii));for(let k=ii;k>=0;k--)C.push(au(-ur/2,k/ii));C.push(C[0].clone());let X=16;for(let k=0;k<=X;k++)for(let z of C){let W=k/X;N.push(at(Vo.x,z.x,W),at(Vo.y,z.y,W),0),U.push(W)}for(let k=0;k<X;k++)for(let z=0;z<C.length-1;z++){let W=k*C.length+z;P.push(W,W+1,W+C.length,W+1,W+C.length+1,W+C.length)}g.setAttribute("position",new Ze(N,3)).setAttribute("rho",new Ze(U,1)).setIndex(P)}let m="float edgeOf(vec2 p){ return hollow * (.985 + (soft(p * 2.7) - .47) * .30 * smoothstep(0., .25, hollow)); }",_=new Mt(g,di({side:gn,uniforms:e,vertexShader:"attribute float rho; varying float rho_; varying vec3 rest, at_; void main(){ rho_ = rho; rest = position; at_ = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",fragmentShader:`uniform float open, hollow, shine; varying float rho_; varying vec3 rest, at_; ${lu} ${cu} ${m}
    void main(){ if (rho_ < edgeOf(rest.xy)) discard; float g = grain(rest); float crust = smoothstep(.90, .95, rho_ + (g - .5) * .05);
      float vein = soft(vec2(rest.x * 3. + rest.y * 1.2, rest.y * .7) * 2.3 + soft(rest.xy * 2.) * 4.);
      vec3 metal = mix(vec3(.90, .60, .28), vec3(.98, .88, .68), smoothstep(.36, .62, vein)) * (.4 + .6 * g);
      vec3 c = metal * (shine * (.85 + .15 * sin(time * 1.1 + rest.y)) + .25 * lit(vec3(0., 0., 1.), at_).g * 3.);
      c = mix(c, mix(vec3(.2, .21, .22), vec3(.42), g) * lit(vec3(0., 0., 1.), at_), crust);
      // The side of the hollow is copper.
      c += vec3(.62, .17, .05) * smoothstep(.07, .0, rho_ - edgeOf(rest.xy)) * step(.02, hollow) * (.6 + shine * .5);
      gl_FragColor = vec4(c, 1.); }`})),b=new Mt(c,di({side:gn,uniforms:e,vertexShader:"uniform float hollow; varying vec3 rest, at_, up_; void main(){ vec3 core = vec3(0., "+Vo.y.toFixed(3)+", 0.); rest = position; up_ = -normal; at_ = (modelMatrix * vec4(core + (position - core) * hollow * 1.02, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",fragmentShader:`uniform float hollow, shine; varying vec3 rest, at_, up_; ${lu} ${cu} ${m}
    void main(){ if (rest.z > .02) discard; float g = grain(rest * hollow); vec3 c = mix(vec3(.22, .07, .035), vec3(.56, .22, .10), g); vec3 n = normalize(up_);
      gl_FragColor = vec4(c * (lit(n, at_) * .9 + vec3(.6, .3, .12) * shine * .30 * smoothstep(-1.1, .1, rest.z)), 1.); }`}));i.add(_,b);let M=new dn(new ei(1,1),di({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 at; varying float on; void main(){ at = uv - .5; on = instanceMatrix[1][1]; vec4 v = viewMatrix * vec4(instanceMatrix[3].xyz, 1.); v.xy += position.xy * instanceMatrix[0][0]; gl_Position = projectionMatrix * v; }",fragmentShader:"varying vec2 at; varying float on; void main(){ float d = length(at) + (soft(at * 9. + on * 3.) - .47) * .22; gl_FragColor = vec4(sky * 2.6 + moonIs * .55 + WARM * lamps[0].w * .01, smoothstep(.5, .1, d) * on * .5); }"}),40);M.frustumCulled=!1,M.renderOrder=7;let E=Array.from({length:40},()=>({at:ue(0,-99,0),v:ue(),t:9,long:1,wide:1}));i.add(M);let S=0,y=(N,U,P,C=1)=>{let X=E[S++%40],k=t()*ur*2;X.at.set(N+Tf(k)*.3,U,P+hu(k)*.3),X.v.set(Tf(k)*C*(.5+t()),.35+t()*.8,hu(k)*C*(.5+t())*.7),X.t=0,X.long=1.8+t()*1.8,X.wide=.8+t()*1.4},T=new ke,L=new mt,I=ue(),F={group:i,uniforms:e,isBroken:!1,landed:[],puff:y,hit(N,U,P=1){let C=au(Math.atan2(N,1),U/Vr);return e.knock.value.set(C.x,C.y,C.z,P),C.add(i.position)},fall(){F.isBroken=!0,x.forEach((N,U)=>{let P=ue(N.home.x,0,N.home.z).normalize(),C=N.home.y/Vr;N.v.set(P.x*(1.2+t()*.9)*(.4+C),t()*.4,P.z*(1+t()*.8)*(.4+C)),N.spin.set(P.z,(t()-.5)*.6,-P.x).multiplyScalar(.7+t()*1.3),N.late=C*.35+t()*.12+U%3*.05,N.home.y<(N.home.x+N.home.z>.15?.7:2.7)&&(N.rests=!0,N.turn.setFromAxisAngle(ue(P.z,0,-P.x),.05+t()*.05),N.at.addScaledVector(P,.06)),N.hits=N.lies=0,N.out=P})},mend(){F.isBroken=!1;for(let N of x)N.at.copy(N.home),N.turn.identity(),N.v.set(0,0,0),N.rests=!1;e.crack.value=0},step(N){e.knock.value.w*=Math.exp(-N*2.6),e.cut.value=e.open.value>.001?1:0,_.visible=b.visible=e.open.value>.001&&!F.isBroken,F.landed.length=0;let U=e.crack.value;for(let[P,C]of x.entries()){if(F.isBroken&&!C.rests)if((C.late-=N)>0)T.compose(C.at,C.turn,ue(1,1,1));else for(let X=0;X<3;X++){let k=N/3;C.v.y-=9.81*k,C.at.addScaledVector(C.v,k);let z=C.spin.length();z>.001&&C.turn.premultiply(L.setFromAxisAngle(I.copy(C.spin).divideScalar(z),z*k));let W=wt(i.position.x+C.at.x,i.position.z+C.at.z)-i.position.y+C.reach*.3*(1-C.lies)-.03*C.lies;if(C.hits&&(C.lies=Rl(1,C.lies+k*1.5),C.turn.slerp(C.flat,1-Math.exp(-k*14*C.lies))),C.at.y<W){C.at.y=W;let $=pg(C.v.y);if($>.8&&C.hits<3){F.landed.push(Rl(1,$/7));for(let ce=0;ce<4;ce++)y(C.at.x,C.at.y-C.reach*.3,C.at.z,.7+$*.2)}if(!C.hits++){let[ce,Me]=[i.position.x+C.at.x+C.v.x*.3,i.position.z+C.at.z+C.v.z*.3];C.flat=new mt().setFromUnitVectors(C.out,ue(wt(ce+.4,Me)-wt(ce-.4,Me),-.8,wt(ce,Me+.4)-wt(ce,Me-.4)).normalize())}C.v.y=$*.16,C.v.x*=.62,C.v.z*=.62,C.spin.multiplyScalar(.55),C.lies>=1&&(C.rests=!0)}}F.isBroken||C.at.copy(C.home).add(I.set(C.home.x,(C.home.y-1)*.12,C.home.z).multiplyScalar(U*.035*(.6+P%4*.25))),T.compose(C.at,C.turn,ue(1,1,1)),C.mesh.matrix.copy(T).multiply(new ke().makeTranslation(-C.home.x,-C.home.y,-C.home.z)),C.mesh.matrixWorldNeedsUpdate=!0}E.forEach((P,C)=>{P.t+=N;let X=P.t/P.long;P.at.addScaledVector(P.v,N),P.v.multiplyScalar(Math.exp(-N*1.6));let k=T.identity().elements,z=X<1?Lt(X*6)*(1-X):0;k[0]=z>0?P.wide*(.6+X*1.8):0,k[5]=z,k[12]=i.position.x+P.at.x,k[13]=i.position.y+P.at.y,k[14]=i.position.z+P.at.z,M.setMatrixAt(C,T)}),M.instanceMatrix.needsUpdate=!0}};return F.step(0),F}function Af(){let i=new Ds(1,5),{position:e}=i.attributes,t=ue();for(let o=0;o<e.count;o++){t.fromBufferAttribute(e,o);let a=1+(Ni(t.x*1.4+30,t.y*1.4+t.z+30)-.5)*.3;e.setXYZ(o,t.x*a*.46,Cl(-.3,t.y*a*.62)+.3,t.z*a*.42)}i.computeVertexNormals();let n={touch:{value:Array.from({length:8},()=>new vt(0,0,0,0))}},s=new Mt(i,di({uniforms:n,vertexShader:"varying vec3 rest, at_, up_; void main(){ rest = position; up_ = mat3(modelMatrix) * normal; at_ = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",fragmentShader:`uniform vec4 touch[8]; varying vec3 rest, at_, up_; ${lu} ${cu}
    void main(){ vec3 n = normalize(up_); vec3 p = rest * 1.7; float g = grain(p); vec2 e = vec2(.012, 0.); n = normalize(n - vec3(grain(p + e.xyy) - g, grain(p + e.yxy) - g, grain(p + e.yyx) - g) / e.x * .018);
      vec3 c = mix(vec3(.17, .185, .2), vec3(.34, .35, .36), g); float vein = smoothstep(.035, .0, abs(soft(rest.xy * 3.1 + rest.z * 2.) - .5)); c = mix(c, vec3(.75, .52, .22), vein * .55);
      vec3 l = lit(n, at_); vec3 eye = normalize(cameraPosition - at_); c = c * l + moonIs * pow(max(dot(reflect(-eye, n), moonTo), 0.), 24.) * .35;
      for (int i = 0; i < 6; i++) { vec3 to = normalize(lamps[i].xyz - at_); c += WARM * lamps[i].w * .02 * pow(max(dot(reflect(-eye, n), to), 0.), 30.); }
      for (int i = 0; i < 8; i++) { float d = distance(at_, touch[i].xyz); float w = touch[i].w; c += vec3(1., .78, .45) * w * (exp(-d * d * 120.) * .9 + exp(-pow((d - (1. - w) * .6) * 18., 2.)) * .3); }
      gl_FragColor = vec4(c, 1.); }`})),r=0;return{mesh:s,touch(o,a=1){n.touch.value[r++%8].set(o.x,o.y,o.z,a)},step(o){for(let a of n.touch.value)a.w*=Math.exp(-o*2.4)}}}var{sin:gg,cos:Gb,PI:Wo,abs:Vb,hypot:_g,max:Wb}=Math,Xb="#c9c3b4",yg="#e6eef4",qb=i=>new Qn({color:i});function Rf(i=!1){let e=new $t,t=new bn,[n,s,r,o]=i?[8.2,4.4,4.2,6]:[3.5,2.5,2.2,4],a=i?"#b9b6ac":Xb;for(let m=0;m<3;m++)t.box(n+1-m*.36,.16,r+1-m*.36,m===2?"#d8d8d2":a,{y:m*.16});let l=.48,[c,h]=[n*(i?.2:.42),s*.78];t.box((n-c)/2-.12,s,r*.72,a,{x:-(n+c)/4+.06,y:l,z:-r*.1}).box((n-c)/2-.12,s,r*.72,a,{x:(n+c)/4-.06,y:l,z:-r*.1}),t.box(c+.2,s-h,r*.72,a,{y:l+h,z:-r*.1}).box(c+.2,s,.1,"#40301f",{y:l,z:-r*.42});for(let m=0;m<o;m++){let _=((m+.5)/o-.5)*(n-.1)*1.02+(i?0:m<o/2?-.1:.1);t.pole(.055*s,.046*s,s,"#dcd6c6",{x:_,y:l,z:r*.42},14).box(.15*s,.05*s,.15*s,"#e2dccb",{x:_,y:l,z:r*.42}).box(.15*s,.05*s,.15*s,"#e2dccb",{x:_,y:l+s*.95,z:r*.42})}t.box(n+.35,.09*s,r+.35,"#dcd6c6",{y:l+s}).gable(n+.5,s*.3,r+.45,"#cfc8b7",{y:l+s*1.09});let u=Math.atan2(s*.3,(n+.5)/2);for(let m of[-1,1])t.add(new si(_g(s*.3,(n+.5)/2)+.12,.13,r+.6),yg,{x:m*(n+.5)/4,y:l+s*1.24+.06,rz:-m*u});let d=new Mt(new ei(c,h),qb("#000"));d.position.set(0,l+h/2,-r*.36);let f=new bn,p=i?12:9;for(let m=0;m<p;m++)f.box(c+.06,h/p*.9,.07,m%2?"#5d676e":"#6d787f",{y:m*h/p});let x=f.mesh();x.position.set(0,l,r*.28),e.add(t.mesh(),d,x);let g={group:e,on:1,shut:0,high:l+s*1.5,door:(m=ue())=>e.localToWorld(m.set(0,l+h*.62,r*.42)),step(){let m=g.on*(1-g.shut*.94);return d.material.color.setRGB(.05+2.6*m,.03+1.45*m,.02+.55*m),x.scale.y=Math.max(.001,g.shut),x.position.y=l+h*(1-g.shut),x.visible=g.shut>.002,m}};return g}var vg=()=>new oi(.2,12,8).scale(1.35,.72,.85);function Yb(i,e,t){let[n,s]=[3,1.9];for(let o of[-1,1])for(let a of[-1,1])i.box(.11,a>0?2.35:2.75,.11,"#5a3a26",{x:o*n/2,z:a*s/2});for(let o=0;o<7;o++)i.box(n/7-.02,.92,.06,o%2?"#7a4e30":"#8a5a38",{x:((o+.5)/7-.5)*n,z:s/2-.12});i.box(n+.2,.07,.72,"#b98a5a",{y:.92,z:s/2-.34});for(let o=0;o<6;o++)i.box(n,.36,.05,o%2?"#5d3b27":"#6a452e",{y:o*.38,z:-s/2});for(let o of[-1,1])for(let a=0;a<3;a++)i.box(.05,.38,s,"#6a452e",{x:o*n/2,y:a*.4});let r=10;for(let o=0;o<r;o++){let a=((o+.5)/r-.5)*(n+.5),l=_g(s+.7,.55);i.add(new si((n+.5)/r+.005,.04,l),o%2?"#f0e4c8":e,{x:a,y:2.62,z:.22,rx:Math.atan2(.55,s+.7)}),i.add(new Ir((n+.5)/r/2,10,Wo,Wo),o%2?"#f0e4c8":e,{x:a,y:2.34,z:.22+(s+.7)/2+.01}).box((n+.5)/r,.13,.02,o%2?"#f0e4c8":e,{x:a,y:2.33,z:.22+(s+.7)/2})}i.add(new si(n+.6,.12,s*.72),yg,{y:2.78,z:-.2,rx:Math.atan2(.55,s+.7)}),t?.(i,n,s)}var xg=[{x:11.2,z:5.2,turn:-.5,cloth:"#2f6b5a"},{x:14.2,z:-2.5,turn:-1.05,cloth:"#b3241f"},{x:-13.5,z:-7,turn:.95,cloth:"#c98a2b"},{x:-8.6,z:-12.2,turn:.5,cloth:"#2b5f7a"},{x:4.5,z:-14.4,turn:-.2,cloth:"#8a3357"}],Zb=ue();function Mg(){let i=new bn,e=Fn(9);for(let[a,{x:l,z:c,turn:h,cloth:u}]of xg.entries())i.at(l,wt(l,c),c,h,()=>Yb(i,u,(d,f)=>{if(a===0)for(let p=0;p<3;p++){d.box(f-.3,.05,.4,"#b98a5a",{y:1.18+p*.42,z:-.68});for(let x=0;x<6;x++)d.add(vg(),g=>g.y>.08?"#c98238":"#a35a22",{x:(x-2.5)*.43,y:1.36+p*.42,z:-.66,ry:e()*.4,s:.92})}else for(let p=0;p<7;p++)d.add(p%2?new oi(.13,9,7):new ri(.11,.13,.26,9),["#c4452f","#d99a35","#e9dcc0","#4f8a6a"][Math.floor(e()*4)],{x:(p-3)*.38,y:1.13,z:.5+e()*.2})}));let t=new bn;for(let a=0;a<5;a++)t.box(3.02,.27,.05,a%2?"#6d4a30":"#7d5638",{y:-(a+1)*.275});t.box(.08,1.36,.03,"#4a3222",{x:-1.2,y:-1.375,z:.03}).box(.08,1.36,.03,"#4a3222",{x:1.2,y:-1.375,z:.03});let n=t.geometry(),s=ui(),r=new $t;r.add(i.mesh());let o=xg.map(({x:a,z:l,turn:c})=>{let h=new $t;h.position.set(a,wt(a,l),l),h.rotation.y=c;let u=new Mt(n,s);return u.position.set(0,2.36,.98),h.add(u),r.add(h),{base:h,flap:u,shut:0,on:1,lamp:(f=ue())=>h.localToWorld(f.set(0,2.14,.35)),at:(f,p,x,g=ue())=>h.localToWorld(g.set(f,p,x))}});return{group:r,all:o,step(){for(let a of o)a.flap.scale.y=Wb(.001,a.shut),a.flap.visible=a.shut>.01}}}function bg(i){let e=new dn(new bn().add(vg(),n=>n.y>.1&&Vb(n.x*9%1+(n.x<0?1:0)-.5)<.16?"#f0c98a":n.y>.02?"#cd8436":"#9c541f").geometry(),ui(),5);e.frustumCulled=!1,i.base.add(e);let t=new ke;return{loaves:e,set(n){n.forEach((s,r)=>e.setMatrixAt(r,t.makeScale(s||1e-4,s||1e-4,s||1e-4).setPosition(-.28+r*.4,1.12+(1-s)*.5,.7))),e.instanceMatrix.needsUpdate=!0}}}var bi=30;function wg(){let i=new $t,e=new bn,t=Fn(31),n=(u,d,f,p,x)=>{e.turned([[0,0],[.3,.02],[.37,.18],[.36,.5],[.27,.72],[x?.31:.09,.8],[x?.33:.13,.9]],12,g=>g.y>.77?"#cdb98f":"#b9a47a",{x:u,y:d,z:f,ry:p,s:[1.15,1,.95]}),x&&e.add(new oi(.3,14,7,0,Wo*2,0,Wo/2),()=>t()>.4?"#e2ac45":"#c78d2c",{x:u,y:d+.8,z:f,s:[1.05,.6,.95]})},s=(u,d)=>wt(u,d);for(let[u,d,f,p]of[[8.2,0,7.6,1],[9,0,7.9,0],[9.75,0,7.6,1],[8.6,0,6.9,0],[9.4,0,6.9,0],[8.95,.8,7.2,0],[7.5,0,7.1,0],[7.85,.78,7,0]])n(u,s(u,f)+d,f,t()*6,p);for(let[u,d,f]of[[6.45,7.7,.1],[7,6.7,-.08],[10.6,7.7,.05]]){for(let p=0;p<60;p++){let[x,g]=[t()*Wo*2,t()**.5],m=(b,M,E=0)=>ue(u+Gb(x)*g*b+f*E,s(u,d)+M,d+gg(x)*g*b),_=[m(.3,0),m(.1,.5,.4),m(.44+t()*.08,1.12+t()*.16,1)];for(let b of[0,1]){let[M,E]=[_[b],_[b+1]],S=new Dn().setFromQuaternion(new mt().setFromUnitVectors(ue(0,1,0),Zb.subVectors(E,M).normalize()));e.add(new ri(.013,.013,M.distanceTo(E),3),"#d3a24a",{x:(M.x+E.x)/2,y:(M.y+E.y)/2,z:(M.z+E.z)/2,rx:S.x,ry:S.y,rz:S.z}),b&&e.add(new oi(.05,5,4),"#e9b650",{x:E.x,y:E.y,z:E.z,rx:S.x,rz:S.z,s:[.9,2.7,.9]})}}e.add(new ai(.12,.03,5,14),"#8a6a35",{x:u+f*.4,y:s(u,d)+.5,z:d,rx:Wo/2})}let r=[[-10.5,6.4],[-1.5,6.4],[7.5,6.4]];for(let[u,d]of r)e.pole(.09,.06,4.9,"#4a3a2e",{x:u,y:s(u,d),z:d},7);let o=[];for(let u=0;u<bi;u++){let d=(u+.5)/bi*2,f=Math.min(1,Math.floor(d)),p=d-f,[x,g]=[r[f],r[f+1]];o.push(ue(at(x[0],g[0],p),4.75-4*p*(1-p)*.75,6.4))}for(let u=0;u<2;u++){let d=new Ao(Array.from({length:12},(f,p)=>{let x=p/11;return ue(at(r[u][0],r[u+1][0],x),4.86-4*x*(1-x)*.75,6.4)}));e.add(new Za(d,24,.018,4),"#1c1a19")}let a=new bn;for(let[u,d,f]of[[-21,-34,1],[14,-46,1.1]])a.at(u,wt(u,d)-1,d,.12,()=>{for(let p=0;p<4;p++)a.box(4,6,9,"#5b5552",{x:(p-1.5)*4}).add(new Ps(new ls([[-2,0],[2,0],[2,2.2]].map(([x,g])=>new fe(x,g))),{depth:9,bevelEnabled:!1}),"#6b6562",{x:(p-1.5)*4,y:6,z:-4.5});for(let p=0;p<3;p++)a.pole(.75,.5,15+p*1.5,"#6a5f5a",{x:-5+p*4.4,z:-6},14).pole(.62,.62,.5,"#4a4340",{x:-5+p*4.4,y:14.4+p*1.5,z:-6},14);for(let p=0;p<8;p++)a.box(1.1,1.8,.1,"#2c2c2f",{x:(p-3.5)*1.9,y:2,z:4.5})},f);let l=new dn(new Ds(.1,1),new Qn,bi);l.setColorAt(0,new Ye);let c=new ke;o.forEach((u,d)=>l.setMatrixAt(d,c.makeTranslation(u))),i.add(e.mesh(),a.mesh(),l);let h=new Float32Array(bi).fill(1);return{group:i,bulbs:o,on:h,step(u){for(let d=0;d<bi;d++){let f=h[d]*(.95+.05*gg(u*8+d*3));l.instanceColor.setXYZ(d,.06+f*3.2,.05+f*2.4,.045+f*1.4)}l.instanceColor.needsUpdate=!0}}}var{max:Sg,min:Cf,random:Ji,sin:Ag}=Math,If={isShut:!1},dr=()=>!If.isShut&&gt.isAwake,$b=[[74,1],[78,1],[81,1],[81,2],[78,1],[79,1],[76,1],[73,1],[76,3],[73,1],[76,1],[79,1],[79,2],[76,1],[78,1],[74,1],[69,1],[74,3],[81,1],[83,1],[81,1],[78,2],[74,1],[79,1],[83,1],[79,1],[76,3],[79,1],[78,1],[76,1],[78,1],[74,1],[78,1],[76,1],[73,1],[69,1],[74,3]],Jb={D:[50,62,66],A:[45,61,67],G:[43,62,67],H:[47,62,66]},Kb="D D A A A A D D D H G A G D A D".split(" "),Wr=[];{let i=0;for(let[e,t]of $b)Wr.push({beat:i,note:e,long:t,part:"flute"}),i+=t;Kb.forEach((e,t)=>{let[n,s,r]=Jb[e];Wr.push({beat:t*3,note:n,long:.8,part:"bass"});for(let o of[1,2])Wr.push({beat:t*3+o,note:s,long:.4,part:"reed"},{beat:t*3+o,note:r,long:.4,part:"reed"})}),Wr.sort((e,t)=>e.beat-t.beat)}var jb=48,du,qo,Rg;function Eg(){if(qo||!gt.inside)return;let{audio:i,dry:e,hall:t,gain:n}=gt.inside;qo=n(0,e),qo.connect(n(.32,t)),du=new ConstantSourceNode(i,{offset:0}),du.start();let s=r=>i.createPeriodicWave(new Float32Array(r.length+1),Float32Array.from([0,...r]));Rg={flute:s([1,.42,.36,.14,.16,.05,.08]),reed:s([.7,.1,.45,.06,.28,.04,.12]),bass:s([1,.5,.2,.12])}}function uu(i,e,t,n,s=0){let{audio:r,noise:o,gain:a}=gt.inside,l=r.currentTime+s,c=a(0,qo),h=i==="bass"?.05:.028;c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(n,l+h),c.gain.setValueAtTime(n,l+Sg(h,t-.05)),c.gain.linearRampToValueAtTime(0,l+Sg(h,t-.05)+.09);for(let[f,p,x]of i==="flute"?[[1,-4,.6],[1,5,.6],[2,2,.22]]:[[1,0,1]]){let g=new OscillatorNode(r,{type:"custom",periodicWave:Rg[i],frequency:Ti(e)*f,detune:p});du.connect(g.detune),g.connect(a(x,c)),g.start(l),g.stop(l+t+.15),g.onended=()=>g.disconnect()}let u=new AudioBufferSourceNode(r,{buffer:o}),d=a(0,qo);d.gain.setValueAtTime(n*.5,l),d.gain.exponentialRampToValueAtTime(1e-4,l+.06),u.connect(new BiquadFilterNode(r,{type:"bandpass",frequency:Ti(e)*3,Q:2})).connect(d),u.start(l,Ji()*2,.08)}var Kt={beat:0,next:0,loud:0,isPlaying:!1,own:void 0,step(i,e,t){if(!dr())return;Eg();let{audio:n}=gt.inside,s=Kt.own??Xt(e,0,1.15),r=-900*(1-Cf(1,s))**1.25+Ag(t*5.4)*(6+60*(1-Cf(1,s))**2)*(s<.98?1:.4);if(du.offset.setTargetAtTime(r,n.currentTime,.05),qo.gain.setTargetAtTime(Kt.loud*Xt(s*3-.12),n.currentTime,.12),!Kt.isPlaying||s<.06)return;let o=at(.5,3.15,Cf(1,s)**.9);for(Kt.beat+=i*o;;){let a=Wr[Kt.next%Wr.length],l=Math.floor(Kt.next/Wr.length)*jb+a.beat;if(Kt.beat<l)break;Kt.beat-l<1.5&&uu(a.part,a.note,a.long/o*.92,{flute:.055,reed:.028,bass:.075}[a.part]),Kt.next++}},play(){Object.assign(Kt,{beat:0,next:0,isPlaying:!0})},theme(i=.62){let e=[...Ul,...Eu];return dr()&&(Eg(),e.forEach((t,n)=>{let s=n*i+(n>=4?i*.5:0),r=n%4===3?i*1.45:i*.96;uu("flute",t+12,r,.085,s),uu("reed",t,r,.035,s),n%2===0&&uu("bass",[50,47,43,45][n/2],i*1.8,.075,s)})),i*9.6}},fr=gt.bed({frequency:420,type:"bandpass",q:.7,breath:.13,wet:.4}),pr=gt.bed({frequency:620,type:"bandpass",q:1.4,breath:.37,wet:.5}),Cg=gt.bed({frequency:300,type:"bandpass",q:.8,breath:.21,wet:.2});function wi(i,{loud:e=.4,click:t=.2,cut:n=1800,wet:s=.4,late:r=0,pan:o=0}={}){if(!dr())return;let{audio:a,dry:l,hall:c,noise:h,gain:u}=gt.inside,d=a.currentTime+r,f=new StereoPannerNode(a,{pan:o});f.connect(l),f.connect(u(s,c));for(let[g,m,_]of i){let b=u(0,f);b.gain.setValueAtTime(m*e,d),b.gain.exponentialRampToValueAtTime(1e-4,d+_);let M=new OscillatorNode(a,{frequency:g*1.12});M.frequency.exponentialRampToValueAtTime(g,d+.02),M.connect(b),M.start(d),M.stop(d+_)}let p=u(0,f);p.gain.setValueAtTime(t*e,d),p.gain.exponentialRampToValueAtTime(1e-4,d+.05);let x=new AudioBufferSourceNode(a,{buffer:h});x.connect(new BiquadFilterNode(a,{type:"lowpass",frequency:n})).connect(p),x.start(d,Ji()*2,.08)}var Xo=(...i)=>dr()&&gt.note(...i),Il=(...i)=>dr()&&gt.air(...i),Tg=0,Ut={lampOut:(i=0)=>(Xo("ice",86-i,{loud:.07,wet:.7}),wi([[190,.3,.08]],{loud:.14,click:.5,cut:4e3})),lampOn:()=>Xo("glass",Tu[14+(Tg=(Tg+1)%6)],{loud:.045,wet:.7,pan:Ji()-.5}),loan:()=>Il({from:700,to:2100,seconds:.5,loud:.028,pan:-.5}),back:()=>Il({from:1700,to:420,seconds:.55,loud:.026,pan:-.4}),gone:()=>Xo("glass",57,{loud:.06,wet:.8,pan:-.5}),shutter(){for(let i=0;i<7;i++)wi([[240-i*8,.3,.05]],{loud:.3,click:.9,cut:2600,late:i*.07,pan:-.45});wi([[92,1,.35],[147,.5,.2]],{loud:.38,click:.8,cut:1500,late:.52,pan:-.45})},board:()=>wi([[128,1,.22],[211,.5,.12],[346,.25,.07]],{loud:.3,click:.8,cut:2200,pan:.3,wet:.5}),creak(i=.1,e=1){if(!dr())return;let{audio:t,dry:n,hall:s,gain:r}=gt.inside,o=t.currentTime,a=.7+Ji()*.6,l=new OscillatorNode(t,{type:"sawtooth",frequency:34});for(let h=0;h<a;h+=.05)l.frequency.linearRampToValueAtTime((30+26*Ag(h/a*3)+Ji()*10)*e,o+h);let c=r(0,n);c.connect(r(.6,s)),c.gain.linearRampToValueAtTime(i,o+.12),c.gain.setTargetAtTime(0,o+a*.6,a*.12);for(let[h,u,d]of[[1150*e,14,1],[1930*e,18,.6],[2870*e,20,.35]])l.connect(new BiquadFilterNode(t,{type:"bandpass",frequency:h,Q:u})).connect(r(d,c));l.start(o),l.stop(o+a+.2)},chairs:i=>wi([[310,.6,.1],[523,.4,.07],[1410,.2,.12]],{loud:.12+.12*i,click:.5,cut:3e3,pan:Ji()*1.2-.6}),hands:()=>Il({from:1500,to:700,seconds:.45,loud:.05,attack:.08}),full:()=>wi([[172,1,.11],[298,.55,.07],[517,.25,.04]],{loud:.55,click:1,cut:1300,wet:.12}),hollow(){wi([[83,1,1.3],[131,.7,.9],[218,.34,.5],[347,.15,.3]],{loud:.4,click:.9,cut:1500,wet:.9}),wi([[83,.5,1.1],[131,.3,.6]],{loud:.24,click:.1,wet:1,late:.17})},coin:(i=1)=>wi([[2310*i,.5,.5],[3820*i,.35,.34],[5430*i,.2,.2]],{loud:.09,click:.5,cut:7e3,wet:.5,pan:Ji()*1.4-.7}),snow:()=>Il({from:900,to:300,seconds:.1,loud:.05}),crack(i=1){for(let e=0;e<6;e++)wi([[150+Ji()*500,.4,.05]],{loud:.27*i,click:1.6,cut:5200,late:e*.04+Ji()*.05,wet:.5});dr()&&gt.thump({note:31,loud:.4*i,seconds:.7})},rumble(){Il({from:260,to:70,seconds:2.6,loud:.4,attack:.08,type:"lowpass",wet:.6}),dr()&&gt.thump({note:26,loud:.8,seconds:1.8})},lump:i=>wi([[58+Ji()*30,1,.4],[121,.4,.2]],{loud:.75*i,click:.7,cut:900,wet:.5,pan:Ji()-.5}),touch:i=>(wi([[230+i%5*34,.7,.08]],{loud:.24,click:.6,cut:1500,wet:.3}),Xo("wood",Tu[5+i*3%8],{loud:.1,wet:.7,pan:(i%5-2)*.25})),refuse:()=>(wi([[108,.9,.3],[160,.5,.2]],{loud:.4,click:.5,cut:900,wet:.5}),Xo("wood",45,{loud:.2})),bell:()=>Xo("bell",62,{loud:.12,wet:1})};var fu={en:{crash:12.14,how:3.66,idea:9.53,stepOne:9.74,stepTwo:10.62,crunch:10.51,push:11.63,stone:10.59,stepThree:14.93,trust:7.08,bitcoin:12.37,honest:5.67,take:5.97,next:3.16},de:{crash:12,how:3.9,idea:10.22,stepOne:10,stepTwo:10.24,crunch:9.67,push:11.27,stone:8.55,stepThree:12.76,trust:6.71,bitcoin:9.88,honest:4.95,take:5.9,next:2.95}};var Ig={en:{title:"How Money Breaks",crash:"America, 1929 to 1933. There was still enough wheat, and the factories were still standing. But a third of the money was gone, and millions of people went hungry.",how:"How can money just be gone? That depends on what holds it up.",idea:"Most of our money is made when a bank lends it, and it vanishes when the loan is paid back. So it is like a swing carousel: it stays up only while it keeps turning.",stepOne:"As long as new loans keep coming, everybody gets paid, and everybody can pay what they owe. The more loans, the faster it turns, and the higher they fly.",stepTwo:"Then people get scared. Banks lend less, and the old loans still have to be paid back. There is less and less money, but the debts stay just as big.",crunch:"Now everybody needs money at the same time, and hardly anybody has any. That is called a liquidity crunch. Even shops that did nothing wrong have to close.",push:"So the central bank gives it a push, with new money, as in 2008 and in 2020. It turns again. But the more money is made, the less each old note buys.",stone:"The other kind of money stands like a stone. Gold, for example. Nobody has to borrow it so that it exists. If nobody lends, it is still there.",stepThree:"It breaks in another way: when somebody makes more of it. Rome\u2019s silver coins were once almost pure. The emperors mixed in copper, a little more each time. After three hundred years, hardly any silver was left.",trust:"Once people notice, nobody wants to keep it. Everybody tries to get rid of it, and it is worth less every day.",bitcoin:"That is why everything about bitcoin hangs on one rule: never more than 21 million. It is no law of nature. It holds because thousands of computers refuse anything else.",honest:"That has a price. When things go wrong, nobody can come to the rescue with new money.",take:"Money made of debt breaks when there is too little of it. Money that keeps breaks when there is too much.",next:"But who wants to wait ten minutes to pay for a loaf of bread?",s1:"It has to keep turning",s2:"Too little, and it falls",s3:"Too much, and it is hollow",cues:{crash:{wheat:"There was",works:"the factories",gone:"a third",hungry:"millions"},how:{holds:"That depends"},idea:{back:"it vanishes",like:"So it is",turns:"it stays up"},stepOne:{paid:"everybody gets",owe:"what they owe",more:"The more"},stepTwo:{bank:"Banks lend",old:"the old loans",less:"There is less",debts:"but the debts"},crunch:{called:"That is called",shops:"Even shops"},push:{bank:"central bank",money:"with new",one:"2008",two:"2020",turns:"It turns",but:"But the more",less:"the less"},stone:{gold:"Gold",nobody:"Nobody",lends:"If nobody"},stepThree:{more:"when somebody",rome:"Rome",copper:"The emperors",late:"After three"},trust:{rid:"Everybody",worth:"and it is"},bitcoin:{rule:"never more",law:"It is no",holds:"It holds",refuse:"refuse"},honest:{rescue:"nobody can"},take:{stone:"Money that"}},year:"America",wheat:"enough wheat",works:"factories",allMoney:"the money",third:"a third of the money: gone",bank:"a bank",loan:"a loan",paidBack:"paid back: gone",ourMoney:"our money",debt:"what somebody owes",debts:"the debts",stop:"Stop the new loans",crunchName:"a liquidity crunch",crunchIs:"everybody needs money, hardly anybody has it",closed:"closed",central:"the central bank",newMoney:"new money",oneNote:"for one old note",loaves:i=>i===1?"1 loaf":`${i} loaves`,gold:"gold",whole:"full inside",hollow:"hollow",silver:i=>`about ${i} % silver`,under:"under Augustus",in215:"around the year 215",in268:"around the year 268",million:"21 million",never:"never more",checks:"a computer that checks",oneMore:"one more?",refused:"refused",noHelp:"no new money, not even now",tooLittle:"too little",ofDebt:"money made of debt",tooMuch:"too much",thatKeeps:"money that keeps",minutes:"10 minutes",truth:["Between 1929 and 1933 the money stock of the United States fell by about a third (Friedman and Schwartz, A Monetary History of the United States). Rome\u2019s figures are measured on coins that were found, and they differ a little from source to source.","Most money today is what stands in bank accounts. Banks make it by lending, and when a loan is paid back it vanishes (Bank of England, Money creation in the modern economy, 2014).","The carousel is a picture, but it flies by real sums: the seats rise because it turns, and when the push is gone they sink and swing. How many lamps, loans and loaves there are is made up, so that you can see it.","It is disputed. Economists argue about how much a central bank should do in a crisis, and about whether the loans of the good years cause the crash. That is what the Austrian school says: Mises, Hayek.","Not every fall in prices is a crunch. When things get cheaper because they are made better, that is good news."]},de:{title:"Wie Geld zerbricht",crash:"Amerika, 1929 bis 1933. Weizen gab es noch genug, und die Fabriken standen auch noch. Aber ein Drittel des Geldes war weg, und Millionen Menschen hungerten.",how:"Wie kann Geld einfach weg sein? Das h\xE4ngt davon ab, was es oben h\xE4lt.",idea:"Das meiste Geld entsteht, wenn eine Bank es verleiht. Und es verschwindet, wenn der Kredit zur\xFCckgezahlt wird. Es ist also wie ein Kettenkarussell: Oben bleibt es nur, solange es sich dreht.",stepOne:"Solange neue Kredite dazukommen, bekommen alle ihr Geld, und alle k\xF6nnen zahlen, was sie schulden. Je mehr Kredite, desto schneller dreht es sich, und desto h\xF6her fliegen sie.",stepTwo:"Dann bekommen die Leute Angst. Die Banken verleihen weniger, und die alten Kredite m\xFCssen trotzdem zur\xFCckgezahlt werden. Es gibt immer weniger Geld, aber die Schulden bleiben genauso gro\xDF.",crunch:"Jetzt brauchen alle gleichzeitig Geld, und kaum jemand hat welches. Das nennt man eine Liquidit\xE4tskrise. Sogar L\xE4den, die nichts falsch gemacht haben, m\xFCssen schlie\xDFen.",push:"Also gibt die Zentralbank einen Schubs, mit neuem Geld, so wie 2008 und 2020. Es dreht sich wieder. Aber je mehr Geld gemacht wird, desto weniger bekommst du f\xFCr jeden alten Schein.",stone:"Das andere Geld steht da wie ein Stein. Gold zum Beispiel. Niemand muss es sich leihen, damit es das gibt. Auch wenn keiner mehr etwas verleiht, ist es noch da.",stepThree:"Es zerbricht anders: wenn jemand mehr davon macht. Roms Silberm\xFCnzen waren einmal fast rein. Die Kaiser mischten Kupfer hinein, jedes Mal ein bisschen mehr. Nach dreihundert Jahren war kaum noch Silber drin.",trust:"Sobald die Leute das merken, will es keiner mehr behalten. Alle versuchen, es loszuwerden, und es ist jeden Tag weniger wert.",bitcoin:"Darum h\xE4ngt bei Bitcoin alles an einer Regel: nie mehr als 21 Millionen. Ein Naturgesetz ist das nicht. Es h\xE4lt, weil Tausende Computer alles andere ablehnen.",honest:"Das hat seinen Preis. Wenn etwas schiefgeht, kann niemand mit neuem Geld zu Hilfe kommen.",take:"Geld aus Schulden zerbricht, wenn es zu wenig davon gibt. Geld, das bleibt, zerbricht, wenn es zu viel wird.",next:"Aber wer will schon zehn Minuten warten, um ein Brot zu bezahlen?",s1:"Es muss sich drehen",s2:"Zu wenig, und es f\xE4llt",s3:"Zu viel, und es ist hohl",cues:{crash:{wheat:"Weizen",works:"die Fabriken",gone:"ein Drittel",hungry:"Millionen"},how:{holds:"Das h\xE4ngt"},idea:{back:"Und es verschwindet",like:"Es ist also",turns:"Oben bleibt"},stepOne:{paid:"bekommen alle",owe:"was sie schulden",more:"Je mehr"},stepTwo:{bank:"Die Banken",old:"die alten",less:"Es gibt immer",debts:"aber die Schulden"},crunch:{called:"Das nennt",shops:"Sogar"},push:{bank:"Zentralbank",money:"mit neuem",one:"2008",two:"2020",turns:"Es dreht",but:"Aber je",less:"desto"},stone:{gold:"Gold",nobody:"Niemand",lends:"Auch wenn"},stepThree:{more:"wenn jemand",rome:"Roms",copper:"Die Kaiser",late:"Nach dreihundert"},trust:{rid:"Alle",worth:"und es ist"},bitcoin:{rule:"nie mehr",law:"Ein Naturgesetz",holds:"Es h\xE4lt",refuse:"alles andere"},honest:{rescue:"kann niemand"},take:{stone:"Geld, das"}},year:"Amerika",wheat:"genug Weizen",works:"Fabriken",allMoney:"das Geld",third:"ein Drittel des Geldes: weg",bank:"eine Bank",loan:"ein Kredit",paidBack:"zur\xFCckgezahlt: weg",ourMoney:"unser Geld",debt:"was jemand schuldet",debts:"die Schulden",stop:"Neue Kredite stoppen",crunchName:"eine Liquidit\xE4tskrise",crunchIs:"alle brauchen Geld, kaum jemand hat welches",closed:"geschlossen",central:"die Zentralbank",newMoney:"neues Geld",oneNote:"f\xFCr einen alten Schein",loaves:i=>i===1?"1 Brot":`${i} Brote`,gold:"Gold",whole:"innen voll",hollow:"hohl",silver:i=>`rund ${i} % Silber`,under:"unter Augustus",in215:"um das Jahr 215",in268:"um das Jahr 268",million:"21 Millionen",never:"nie mehr",checks:"ein Computer, der pr\xFCft",oneMore:"noch eins?",refused:"abgelehnt",noHelp:"kein neues Geld, auch jetzt nicht",tooLittle:"zu wenig",ofDebt:"Geld aus Schulden",tooMuch:"zu viel",thatKeeps:"Geld, das bleibt",minutes:"10 Minuten",truth:["Von 1929 bis 1933 schrumpfte die Geldmenge der USA um rund ein Drittel (Friedman und Schwartz, A Monetary History of the United States). Roms Zahlen sind an gefundenen M\xFCnzen gemessen und weichen je nach Quelle ein wenig voneinander ab.","Das meiste Geld ist heute das, was auf Bankkonten steht. Banken erschaffen es, indem sie Kredite vergeben, und wenn ein Kredit zur\xFCckgezahlt wird, verschwindet es wieder (Bank of England, Money creation in the modern economy, 2014).","Das Karussell ist ein Bild, aber es fliegt nach echten Rechnungen: Die Sitze steigen, weil es sich dreht, und ohne Schub sinken sie und schaukeln. Wie viele Lampen, Kredite und Brote es gibt, ist ausgedacht, damit man es sehen kann.","Es ist umstritten. \xD6konomen streiten dar\xFCber, wie viel eine Zentralbank in einer Krise tun soll und ob die Kredite der guten Jahre den Absturz verursachen. Das sagt die \xD6sterreichische Schule: Mises, Hayek.","Nicht jeder Preisr\xFCckgang ist so eine Krise. Wenn etwas billiger wird, weil man es besser herstellt, ist das eine gute Nachricht."]}};var{sin:Fi,cos:gr,PI:Ms,max:Of,min:Xr,hypot:Dg,abs:Lf,floor:mu,atan2:ew}=Math,mn=Fn(2008),Xe=dg(),en=Rf(),wn=Rf(!0);wn.group.position.set(Hs.x,wt(Hs.x,Hs.z)-.1,Hs.z);wn.group.rotation.y=.62;wn.on=0;var bs=Mg(),[Ll]=bs.all,tw=bg(Ll),Gs=wg(),Qi=mg(),Zo=Af();Zo.mesh.position.set(et.x,wt(et.x,et.z),et.z);Zo.mesh.scale.setScalar(1.55);var ys=Af();ys.mesh.scale.setScalar(.34);var Ln=Qm(),vs=eg(90),Jo=lg(),it=sg(gs),mr=new bl(420),Pf=new Kh(60),pu=nu(Array.from({length:15},(i,e)=>{let t=[2.2,2.45,2.62,3.05,3.3,3.75,3.95,4.12,1.5,1.32,-1.5,-1.68,.95,-1.1,4.4][e],n=9.3+mn()*1.7;return[Fi(t)*n,gr(t)*n,t+Ms+(mn()-.5)*.5,.95+mn()*.1]}),"look"),Df=nu([[-7.4,5.4,2.2],[-8.4,3.4,1.95],[-9,.6,1.6],[7.9,4.6,4.1],[8.8,2.2,4.4],[-6.3,-6.6,.75],[6.2,-7.2,5.6]],"reach",{seed:300,kinds:5}),Lg=2.05,gu=nu(Array.from({length:26},(i,e)=>{let t=e%2,n=.62+e/26*(Ms*2-1.24),s=5.6+t*2.3+mn()*.7;return[et.x+Fi(n)*s,et.z+gr(n)*s,n+Ms,.96+mn()*.1]}),"stand",{seed:400,kinds:6,lanterns:!0}),Yo=new bl(700);{let i=0;for(;i<700;){let[e,t]=[et.x+(mn()-.5)*190,et.z-14-mn()**1.4*120];if(Dg(e-_n.x,t-_n.z)<16)continue;let n=.35+mn()*.7;Yo.set(i++,e,wt(e,t)+1,t,.75,n*.9,n*.5,n*.18)}Yo.send()}gs.add(Xe.group,en.group,wn.group,bs.group,Gs.group,Qi.group,Zo.mesh,ys.mesh,Ln.mesh,vs.mesh,Jo.mesh,mr.mesh,Pf.mesh,pu.group,Df.group,gu.group,Yo.mesh);var Cn="",Bf=!1,Ht={lend:0,repay:0,push:.11,most:Ui,until:0,lent:0,paid:0,pass:0,hopped:0,from:en},Nf=new Set,Ct={lookers:0,askers:0,checkers:0,far:0,lanterns:1,loaves:5,stringOn:bi},Ki={at:ue(),light:0,color:[1,.62,.3]},re=Qf({step(i,e){on.time.value=Di.time.value=e,rw(i,e),Et.step(i,e),tt.lay(),aw()},draw:()=>re.isBlind||Bm(),resize(i){Om(i),$m(i);let[e,t,n]=i.W<i.H*.95?[-4.7,10.6,.35]:[-12,2.6,.8];en.group.position.set(e,wt(e,t),t),en.group.rotation.y=n,en.group.updateMatrixWorld(!0)}}),ln=lp(re,gt,Ig),Ws=op(re,gt,ln,fu),{tell:nw}=Ws,zf=i=>Ws.steps(["s1","s2","s3"],i),Re=ue(_n.x,wt(_n.x,_n.z),_n.z),pn=(i,e={},t={})=>({isTall:n,H:s})=>({...i,...n?e:s<500?t:{}}),Et=tg(re,{crash:pn({at:[2.2,2.75,6.6],yaw:13,pitch:3,wide:17,high:7.3},{at:[4.6,3,6.4],yaw:14,pitch:4,wide:10.4,high:8}),hungry:pn({at:[3.4,1.7,7.2],yaw:24,pitch:2,wide:12,high:5.2},{at:[5.2,2.2,6.8],yaw:26,pitch:3,wide:7.4,high:6}),dark:pn({at:[0,5.6,0],yaw:16,pitch:-3,wide:14,high:10},{wide:11.5,high:11}),both:pn({at:[-3.6,5,0],yaw:4,pitch:6,wide:23.5,high:11},{at:[-.6,4.7,3],yaw:6,pitch:14,wide:14.5,high:14}),bank:pn({at:[-7.6,3.4,1.6],yaw:20,pitch:3,wide:15,high:7.6},{at:[-2.4,4.4,5],yaw:14,pitch:10,wide:11.5,high:12}),fly:pn({at:[0,4.9,0],yaw:24,pitch:-4,wide:19,high:9.8},{pitch:3,wide:16,high:12}),wide:pn({at:[-1.8,4.9,0],yaw:2,pitch:8,wide:25,high:11},{at:[0,4.4,3],yaw:5,pitch:15,wide:16.5,high:15}),sink:pn({at:[.9,3.95,0],yaw:14,pitch:0,wide:14.5,high:8.1},{at:[0,4.2,0],wide:11.2,high:11}),still:pn({at:[0,3.4,0],yaw:10,pitch:-2,wide:13,high:7.4},{wide:9.6,high:10}),hands:pn({at:[.4,1.95,2.4],yaw:13,pitch:2,wide:7,high:3.05},{at:[.54,2.3,2.34],wide:4.7,high:4.6}),shop:pn({at:[11,1.75,5.2],yaw:-22,pitch:5,wide:7.4,high:3.7},{wide:4.6,high:4.6}),central:pn({at:[-8.6,4.9,-6],yaw:15,pitch:7,wide:29,high:15},{at:[-6.2,5.6,-5],yaw:9,pitch:15,wide:18.5,high:20}),counter:pn({at:[10.2,2.05,5],yaw:-4,pitch:4,wide:8,high:3.9},{at:[11,1.8,5.2],yaw:-20,wide:4.4,high:4.4}),stone:pn({at:[Re.x-.6,Re.y+2.35,Re.z],yaw:-10,pitch:-5,wide:11,high:6},{at:[Re.x,Re.y+2.4,Re.z],wide:5.6,high:6.6}),behind:pn({at:[Re.x-2.5,Re.y+1.9,Re.z+1.4],yaw:128,pitch:6,wide:15,high:7.4},{at:[Re.x-.6,Re.y+2,Re.z+.6],yaw:124,pitch:9,wide:7.6,high:9}),cut:pn({at:[Re.x-1.75,Re.y+2.2,Re.z],yaw:0,pitch:-4,wide:9.4,high:5.9},{at:[Re.x-.3,Re.y+3.2,Re.z],wide:4.6,high:8}),trust:pn({at:[Re.x,Re.y+2,Re.z+.4],yaw:14,pitch:-1,wide:11.5,high:6},{at:[Re.x,Re.y+2.2,Re.z+.4],wide:6.4,high:7}),ring:pn({at:[et.x,wt(et.x,et.z)+1.35,et.z],yaw:-8,pitch:7,wide:9.5,high:4.4},{wide:5.6,high:5.4}),many:pn({at:[et.x,wt(et.x,et.z)+2.2,et.z-3],yaw:6,pitch:10,wide:24,high:9},{wide:11.5,high:11,pitch:14}),alone:pn({at:[et.x+.5,wt(et.x,et.z)+1.05,et.z+.5],yaw:3,pitch:3,wide:6,high:3.1},{wide:3.6,high:3.6}),take:pn({at:[21.4,Re.y+1.35,-11.2],yaw:99,pitch:3,wide:10.4,high:5.8},{at:[21,Re.y+1.5,-12],yaw:113,pitch:12,wide:5.4,high:9}),next:pn({at:[11.4,1.7,5.6],yaw:-12,pitch:3,wide:6.6,high:3.5},{wide:4.3,high:4.3})}),tt=rg(re,Et),{at:cn,spot:xu,isLow:$o}=tt,Yn=(i,e={})=>()=>({b:ln.of(i),...e}),_u=(i,e)=>()=>({b:ln.of(i),small:ln.of(e)}),Vt=ue(),iw=i=>{let e=[];for(let t=0;t<Xr(Mi,Ht.most)&&e.length<i;t++)Xe.lit[t]===0&&!Nf.has(t)&&e.push(t);return e};function Uf(i=2,e=Ht.from){let t=iw(i),n=t[0]??mu(mn()*Ui);return t.forEach(s=>Nf.add(s)),Ut.loan(),Jo.fly({from:s=>e.door(s),to:s=>Xe.bulb(n,s),long:e===wn?1.4:1.25,arc:e===wn?2.6:1.6,size:e===wn?1.5:1,done(){for(let s of t)Xe.lit[s]=1,Xe.flash[s]=1,Nf.delete(s);Xe.push(Ht.push),Ut.lampOn()}})}function Ff(i=2,e=!0){let t=[];for(let s=Mi-1;s>=0&&t.length<i;s--)Xe.lit[s]>0&&t.push(s);if(!t.length)return;for(let s of t)Xe.lit[s]=0;let n=Xe.seats[Xe.under(t[0])];return e&&(Ut.lampOut(6-Xe.money/Ui*6),Ut.back()),Xe.push(-.02),Jo.fly({from:s=>s.copy(n.at).setY(n.at.y+.6),to:s=>en.door(s),long:1.5,arc:1.3,fades:!0,warm:.8,done:()=>e&&Ut.gone()})}function sw(){let i=mu(mn()*12),[e,t]=[Xe.seats[i],Xe.seats[(i+1+mu(mn()*2))%12]];Jo.fly({from:n=>n.copy(e.at).setY(e.at.y+.5),to:n=>n.copy(t.at).setY(t.at.y+.5),long:.8,arc:.7,size:.75})}var Pg=0;function rw(i,e){If.isShut=!!re.isBlind;for(let[a,l,c]of[["lend","lent",()=>Uf()],["repay","paid",()=>Ff()],["pass","hopped",sw]]){if(!Ht[a]){Ht[l]=0;continue}for(Ht[l]+=i*Ht[a];Ht[l]>=1;)Ht[l]-=1,c()}Ht.lend&&!Ht.repay&&Xe.money>=Xr(Mi,Ht.most)-1&&mn()<i*Ht.lend&&Ff(2,!1),Xe.step(i,e);for(let a of Xe.knocks.slice(0,1))Xe.speed<.5&&Ut.chairs(a);for(let a of[en,wn])a.step(i);bs.step(),Gs.step(e),Qi.step(i),Zo.step(i),vs.step(i),vs.landed&&Ut.snow();for(let a of Qi.landed)Ut.lump(a),Et.shake(a*.8);for(let a of it.all)a.group.visible&&a.update(i);it.baker.update(i),tw.set([0,1,2,3,4].map(a=>Xt(Ct.loaves-a))),Ln.mesh.visible&&(Ln.mesh.rotation.y=.32+Fi(e*.6)*(Pn?0:.24));let t=0;for(let a=0;a<Mi;a++,t++){let l=Xe.lit[a]*.62+Xe.flash[a]*1.2;if(l<.01){mr.off(t);continue}Xe.bulb(a,Vt),mr.set(t,Vt.x,Vt.y,Vt.z,.95+Xe.flash[a]*1.4,l*.62,l*.31,l*.1)}for(let a=0;a<bi;a++,t++){let l=Gs.group.visible?Gs.on[a]:0,c=Gs.bulbs[a];mr.set(t,c.x,c.y,c.z,1.1,l*.45,l*.33,l*.17)}bs.all.forEach((a,l)=>{a.lamp(Vt);let c=a.on*(1-a.shut);mr.set(t++,Vt.x,Vt.y,Vt.z,1.7,c*.7,c*.36,c*.12),l<3&&on.lamps.value[l+1].set(Vt.x,Vt.y,Vt.z,c*3.4)});let n=Ct.checkers*Ct.lanterns;gu.lamps.forEach((a,l)=>mr.set(t++,a.x,a.y,a.z,1.3,n*(.85+.15*Fi(e*5+l*2)),n*.5,n*.17)),Jo.step(i,mr,t),mr.send(),en.door(Vt),on.lamps.value[0].set(Vt.x,Vt.y+.3,Vt.z+.6,en.on*(1-en.shut)*5),wn.door(Vt),on.lamps.value[4].set(Vt.x+1,Vt.y,Vt.z+1.4,wn.on*16),on.lamps.value[5].set(Ki.at.x,Ki.at.y,Ki.at.z,Ki.ground??Ki.light*.16),wl.position.copy(Ki.at),wl.color.setRGB(...Ki.color),wl.intensity=Ki.light,pu.group.visible=Ct.lookers>0,pu.group.position.y=Pn?0:Lf(Fi(e*4.6))*.05*Lt((Xe.speed-.7)*2),Df.group.visible=Ct.askers>0,gu.group.visible=Ct.checkers>0,Yo.mesh.visible=Ct.far>0,Yo.mesh.visible&&(Yo.mesh.material.uniforms.dim.value=Ct.far*Ct.lanterns);let s=0,r=(a,l,c,h)=>s<60&&Pf.set(s++,a,l,c,h);if(!Bf)for(let{group:a,small:l}of it.all)a.visible&&r(a.position.x,a.position.z,1.05*l);for(let a of[pu,Df])if(a.group.visible)for(let[l,c]of a.places)r(l,c,1);for(r(_n.x,_n.z,3.6,3),r(et.x,et.z,2.5,2.3);s<60;)Pf.set(s++,0,0,0);let o=Xe.speed/1.3;Pg=Xe.speed<.05?Pg+i:0,Kt.step(i,o,e),Cg.set({loud:Cn==="crash"?0:.05*Xt(o)**1.5,frequency:220+340*Xt(o)},.2)}var Xs=async(i,{out:e=.4,back:t=.6}={})=>{await re.during(e,n=>Di.dark.value=Of(Di.dark.value,Ei(n))),tt.clear(),i(),re.during(t,n=>Di.dark.value=1-Ei(n))},St=(i,e,t=.15)=>{let n=ln.of(i),s=n.indexOf(ln.of("cues")[i][e]);if(s<0)throw new Error(`${i} has no word for ${e}`);let r=kf+s/n.length*(fu[ln.language][i]-.6)-t;return re.wait(Of(0,r-re.time))},kf=0,pi=(i,e)=>(kf=re.time+(document.getElementById("together-line").classList.contains("shown")?.7:0),nw(i,e));var yu=(i,e,t,n)=>{let s=i[e];return re.during(n,r=>i[e]=at(s,t,Lt(r)))},Si=(i,e,t=[1,.62,.3],n)=>Object.assign(Ki,{light:e,color:t,ground:n}).at.copy(i);function ow(){Bf=!0,it.all.forEach((i,e)=>{i.group.visible=!0,Xe.seats[e].rider=i,i.speed=0,i.over(null).lookAt(null).reachFor(null).pose("sit",1,{seat:.46*i.small,seconds:.01})})}function Ko(){Bf=!1,it.all.forEach((i,e)=>{Xe.seats[e].rider=void 0,i.speed=void 0,i.hold(null),i.over(null).lookAt(null).reachFor(null).pose("stand",1,{seconds:.01}),i.group.visible=!1})}var ji=(i,e,t,n,s)=>(Tl(i,e,t,n,s).group.visible=!0,i),Vs=Object.assign(document.createElement("button"),{type:"button",className:"press",hidden:!0});document.body.append(Vs);var Hf=!1,Ng=!1;Vs.onclick=()=>{Ng=Hf=!0};function aw(){if(Vs.hidden)return;let i=Et.on(en.door(Vt)),e=Vs.offsetWidth/2+12,t=Xr(re.W,re.H)/800;Vs.style.transform=`translate(${Xt(i.x,e,re.W-e)}px, ${Xr(i.y+(re.isTall?120:175)*t,re.H*(re.isTall?.66:.72))}px) translate(-50%, -50%)`}async function lw(){Cn="crash",Hr("old"),Di.old.value=.94,wn.group.visible=!1,Di.exposure.value=1.05,Xe.settle(0,.2),Xe.fill(0),en.on=0,en.shut=1,Gs.group.visible=!0,Ln.mesh.visible=ys.mesh.visible=Qi.group.visible=!1,bs.all.forEach((o,a)=>{o.on=a?0:.7,o.shut=a?1:0}),Ko(),it.all.forEach((o,a)=>{ji(o,5.4-a*1.02+(mn()-.5)*.3,7.6+(mn()-.5)*.5,Ms/2+(mn()-.5)*.5).speed=0}),Tl(it.baker,11.35,4.75,-.5).lookAt(it.all[0]),Si(ue(4,5.2,9.5),16,[1,.93,.82],1.4),Et.look("crash"),Et.step(0,0),Ws.ready("crash","how","idea"),fr.set({loud:.05},1),gt.mood("dark",{loud:.34,open:420,seconds:1.5}),await sp(re,{to:()=>Et.on(Gs.bulbs[15],Xr(re.W,re.H)*.06),hold:.45,seconds:1.15});let i=1929,e=pi("crash",{rest:.7});tt.add(xu(re.isTall?.5:.1,re.isTall?.08:$o()?.16:.1),()=>({b:String(i),small:ln.of("year")}),"year"),re.during(9,(o,a)=>it.all.forEach((l,c)=>{let h=Lt((a-1.6-c*.16)/.8);l.speed=h>.02&&h<.98?.8:0,l.pose(h>.02&&h<.98?"walk":"stand",1,{seconds:.25}),l.group.position.x=5.4-c*1.02+h*.7})),await St("crash","wheat");let t=tt.add(cn(ue(8.6,2.2,7.3),re.isTall?60:30,0),Yn("wheat"),"money");await St("crash","works");let n=tt.add(cn(ue(re.isTall?-9:-20,re.isTall?9:10,-38),0,0),Yn("works"));await St("crash","gone"),tt.drop(t,n);let s=tt.add(cn(ue(re.isTall?4.6:3.6,4.55,6.4),0,44),()=>({b:ln.of(Ct.stringOn>20.5?"allMoney":"third"),bar:Ct.stringOn/bi}),"money"),r=bi;re.during(2.6,o=>{Ct.stringOn=bi-10*o,i=1929+Xr(4,mu(o*4.3));for(let a=0;a<bi;a++)Gs.on[a]=Xt(Ct.stringOn-a);Math.ceil(Ct.stringOn)<r&&Ut.lampOut(bi-(r=Math.ceil(Ct.stringOn)))}),await St("crash","hungry",.5),Et.look("hungry",3.2),it.children.forEach(o=>o.over("reach",.9,{seconds:1.2})),await e,tt.drop(s)}async function cw(){await Xs(()=>{Cn="how",Gs.group.visible=!1,wn.group.visible=!0,Hr("fair"),Di.old.value=0,Di.exposure.value=1,ow(),Ct.lookers=1,en.shut=0,en.on=.25,bs.all.forEach(e=>Object.assign(e,{on:1,shut:0})),Si(ue(6,3,12),5,[.5,.75,.9],0),Et.look("dark")}),gt.mood("night",{loud:.32,open:620,seconds:1.5}),pr.set({loud:.012},1.5);let i=pi("how",{rest:.35});Ws.ready("stepOne","stepTwo"),await St("how","holds",.4),Et.look("both",4.2);for(let e=0;e<8;e++)Xe.lit[e]=1,Xe.flash[e]=.7,Ut.lampOn(),await re.wait(.2);await i}async function hw(){Cn="idea",gt.mood("open",{loud:.34,open:800,seconds:1.5}),Et.look("bank",1.6),yu(en,"on",1,.8);let i=pi("idea",{rest:.4});await re.wait(.5);let e=tt.add(cn(()=>Vt.copy(en.group.position).setY(en.high+.5),0,re.isTall?-4:-10),Yn("bank"));Ht.push=.05;let t=Uf(2),n=tt.add(cn(()=>t.at,re.isTall?10:0,-52),Yn("loan"),"money");await re.wait(1.25),tt.drop(n);let s=tt.add(cn(ue(0,7.6,0),re.isTall?40:0,re.isTall?-150:-112),Yn("ourMoney"),"money");Uf(2),await St("idea","back",.2);let r=Ff(2),o=tt.add(cn(()=>r.is?r.at:en.door(Vt),re.isTall?40:0,-52),Yn("paidBack"),"debt");await St("idea","like"),tt.drop(o,e),Et.look("both",1.8),Kt.loud=.8,Kt.play(),Object.assign(Ht,{lend:2.4,push:.115,most:26}),await St("idea","turns"),pr.set({loud:.03},2),await i,tt.drop(s)}async function uw(){Cn="stepOne",zf(1),Object.assign(Ht,{lend:2.6,most:40,pass:1.6}),gt.mood("warm",{loud:.3,open:1e3,seconds:2}),Et.look("fly",2.6);let i=pi("stepOne",{rest:.3});await St("stepOne","paid"),Ht.pass=3,await St("stepOne","owe",.5);let e=dw(),t=tt.add(cn(()=>Vt.copy(e.at).addScaledVector(e.up,-1.2),0,34),Yn("debt"),"debt");await St("stepOne","more",.2),tt.drop(t),Object.assign(Ht,{lend:3.2,most:Ui,pass:1}),pr.set({loud:.05},2),it.all.forEach((n,s)=>{re.wait(.4+s%5*.4).then(()=>Cn==="stepOne"&&n.over("lift",.9))}),Et.look("wide",2.4),await re.wait(.9),Object.assign(Vs,{hidden:!1,textContent:ln.of("stop")}),requestAnimationFrame(()=>Vs.classList.add("shown")),re.waits="stop",re.until(()=>Hf,6.2).then(fw),await i,await re.until(()=>re.waits!=="stop")}var dw=()=>Xe.seats.reduce((i,e)=>e.at.distanceTo(tn.position)<i.at.distanceTo(tn.position)?e:i);function fw(){re.waits=void 0,Hf=!0,Vs.classList.remove("shown"),re.wait(.4).then(()=>Vs.hidden=!0),Object.assign(Ht,{lend:0,pass:0}),Ut.shutter(),re.during(.6,i=>en.shut=i*i)}async function pw(){Cn="stepTwo",zf(2),gt.mood("tense",{loud:.3,open:620,seconds:3}),it.all.forEach(s=>s.over(null).lookAt(en.door(ue())));let i=pi("stepTwo",{rest:.2}),e=()=>Xe.money/Ui;await St("stepTwo","bank"),pr.set({loud:.02},3),await St("stepTwo","old",.4),Ht.repay=2.9,Et.look("sink",5),re.until(()=>Xe.money<=3.5||Cn!=="stepTwo").then(()=>Ht.repay=0),await St("stepTwo","less",.3);let t=tt.add(xu(re.isTall?.27:.85,re.isTall?.71:$o()?.24:.2),()=>({b:ln.of("ourMoney"),bar:e()}),"money");await St("stepTwo","debts",.2);let n=tt.add(xu(re.isTall?.73:.85,re.isTall?.71:$o()?.52:.55),()=>({b:ln.of("debts"),bar:1}),"debt");Xe.air=.3,gt.mood("dark",{loud:.22,open:420,seconds:3}),await i,await re.until(()=>Xe.money<=3.5,4),Ht.repay=0,tt.drop(t,n)}async function mw(){Cn="crunch",Ws.ready("crunch","push"),Et.look("still",2.4),Xe.brake=.35,Xe.air=.75;for(let n=0;n<3;n++)re.wait(.3+n*.9).then(()=>Ut.creak(.09-n*.022,1-n*.12));Xe.firm=1,await re.until(()=>Xe.speed<.12,6);for(let[n,s]of Xe.seats.entries()){let r=s.a+Xe.angle,o=.23+(gr(r-.23)>0?1:-1)*(.62+s.luck*.45),[a,l]=[Fi(o),gr(o)];s.goal=ew(gr(r)*a+Fi(r)*l,-Fi(r)*a+gr(r)*l)+(n%5===2?Ms*2:0)}await re.until(()=>Xe.speed<.01,6),Kt.isPlaying=!1,pr.set({loud:0},.6),gt.mood("alone",{loud:0,open:200,seconds:.5}),fr.set({loud:.075,frequency:360},1),Xe.air=1.5,it.all.forEach(n=>n.lookAt(null)),await re.wait(1.5),Ut.creak(.045,.8),Ct.lookers=0,Ct.askers=1,Et.look("hands",3.4),re.during(2.5,n=>Si(ue(3.4,3.3,10.5),at(5,21,Lt(n)),[.66,.82,.95],0)),await re.wait(.9),Ut.hands(),it.all.forEach((n,s)=>n.reachFor(Xe.seats[s].at.clone().add(ue().setFromMatrixColumn(Xe.seats[s].basis,2).multiplyScalar(.95)).setY(Xe.seats[s].at.y+.62*n.small)).over("reach",1,{seconds:.7})),await re.wait(1.7),gt.mood("dark",{loud:.2,open:380,seconds:2});let i=pi("crunch",{rest:1.7});await St("crunch","called");let e=tt.add(xu(.5,re.isTall||$o()?.2:.17),_u("crunchName","crunchIs"));await St("crunch","shops",.5),tt.drop(e),Tl(it.baker,11.35,4.75,-.5).lookAt(ue(3,1.6,9)),Ct.loaves=5,Si(ue(10.4,2.6,8.6),9,[1,.72,.42],.4),Et.look("shop",1.7),await re.wait(1.9),bs.all.forEach((n,s)=>{re.wait(s?.9+s*.3:.35).then(async()=>{await re.during(.45,r=>n.shut=r*r),Ut.board()})}),await re.wait(1);let t=tt.add(cn(()=>Ll.at(0,1.75,1.1),0,0),Yn("closed"),"no");re.during(1,n=>Ki.light=at(9,4,n)),await i,tt.drop(t)}async function gw(){Cn="push",await Xs(()=>{Object.assign(Xe,{brake:0,air:.16,firm:0});for(let o of Xe.seats)o.goal=0;Ct.askers=0,Ct.lookers=1,Si(re.isTall?ue(1,5,13):ue(-6,4,10),8,[.6,.8,.95],0),Et.look("central"),it.all.forEach(o=>o.over(null).reachFor(null).lookAt(wn.door(ue())))},{out:.35,back:.7});let e=pi("push",{rest:.8});await St("push","bank",.5),yu(wn,"on",1,.7),Ut.bell();let t=tt.add(cn(()=>Vt.copy(wn.group.position).setY(wn.group.position.y-.6),0,22),Yn("central"));await St("push","money",.5),gt.mood("lift",{loud:.3,open:800,seconds:2}),Kt.own=.15,Kt.loud=.72,re.wait(.4).then(()=>Kt.theme(.56)),re.during(3.4,o=>Kt.own=at(.15,1,Lt(o))),Object.assign(Ht,{from:wn,lend:9,push:.13,most:Ui});let n=2008,s=tt.add(cn(()=>{let o=wn.door(Vt);return Vt.set(at(o.x,0,.42),at(o.y,6.6,.42)+4.7,at(o.z,0,.42))},re.isTall?30:0,$o()?8:-14),()=>({b:ln.of("newMoney"),small:String(n)}),"money");it.all.forEach(o=>o.lookAt(null)),await re.wait(1.5),Ht.lend=1,await St("push","two",.25),n=2020,Object.assign(Ht,{lend:17,push:.09,most:Mi}),re.wait(2.4).then(()=>Object.assign(Ht,{lend:3,push:.1})),await St("push","turns",.1),tt.drop(t,s),pr.set({loud:.03},1.5),fr.set({loud:.03,frequency:420},2),Et.look("wide",.95),re.wait(1.6).then(()=>{Kt.own=void 0,Kt.play(),Kt.loud=.6}),await St("push","but",.15),tt.clear(),bs.all.forEach(o=>{re.during(.5,a=>o.shut=1-Lt(a))}),Ct.loaves=5,Si(ue(10.6,2.9,8.4),11,[1,.72,.42],.5),it.baker.lookAt(ue(9,1.6,9)),Et.look("counter",1.5),await re.wait(.5);let r=tt.add(cn(()=>Ll.at(.5,1.1,.95),(re.isTall,0),re.isTall?90:74),()=>({b:ln.of("loaves")(Math.ceil(Ct.loaves-.3)),small:ln.of("oneNote")}),"money");await St("push","less",.3),await re.wait(1);for(let o=0;o<2;o++)Ut.lampOut(8),await yu(Ct,"loaves",4-o,.5),await re.wait(.35);await e,await re.wait(.8),tt.drop(r)}async function xw(){Ws.ready("stone","stepThree","trust"),await Xs(()=>{Cn="stone",Ws.noSteps(),Hr("night"),Qi.group.visible=!0,Object.assign(Ht,{from:en,lend:0}),Ct.lookers=1,wn.on=0,Ko(),ji(it.nora,Re.x-1.62,Re.z+.35,1.35),ji(it.ida,Re.x-3,Re.z+.9,1.2),ji(it.yuki,Re.x+2.5,Re.z+.7,-1.1),Si(ue(Re.x-2.6,Re.y+3.4,Re.z+4.4),18,[1,.84,.6],5),Et.look("stone")},{out:.5,back:1}),Kt.loud=.16,pr.set({loud:.006},1),gt.mood("night",{loud:.34,open:560,seconds:2}),fr.set({loud:.035,frequency:420},1);let i=pi("stone",{rest:.7});it.nora.pose("reach").reachFor(ue(Re.x-.86,Re.y+1.25,Re.z+.3)),await St("stone","gold",.5),await Ug(Ut.full,.5);let e=tt.add(cn(ue(Re.x+.1,Re.y+Vr-.1,Re.z),0,-34),Yn("gold"),"money");await St("stone","nobody",.1),it.nora.reachFor(null).pose("stand"),await St("stone","lends",1),tt.drop(e),Et.look("behind",2.4),en.shut=1,Kt.loud=.3,Ht.repay=11,Xe.brake=.22,await i,await re.until(()=>Xe.money<1,3),Ht.repay=0,Kt.isPlaying=!1}async function Ug(i,e){for(let t=0;t<3;t++)i(),Qi.hit(-.9,1.6,e),await re.wait(i===Ut.hollow?.42:.3)}async function _w(){await Xs(()=>{Cn="stepThree",zf(3),Ko(),Ct.lookers=0,Xe.fill(0),Xe.settle(0),Xe.brake=0,Et.look("cut"),Ln.mesh.visible=!0,Ln.silver.value=.97,Ln.on.value=0,Ln.mesh.position.set(...re.isTall?[Re.x-.35,Re.y+6,Re.z+.6]:[Re.x-4.1,Re.y+2.9,Re.z+.8]),Ln.mesh.scale.setScalar(re.isTall?.78:1.12),Si(ue(Re.x-3,Re.y+3.4,Re.z+7),8,[.7,.85,.95],0)});let{open:i,hollow:e}=Qi.uniforms;gt.mood("open",{loud:.3,open:720,seconds:2});let t=pi("stepThree",{rest:.5});await re.wait(.3),gt.note("bowl",50,{loud:.2,wet:.9}),re.during(1.6,u=>i.value=Lt(u)),await St("stepThree","more",.2);let n=cn(ue(Re.x+.15,Re.y+1.4,Re.z),re.isTall?0:175,0),s=tt.add(n,Yn("whole"),"money");await St("stepThree","rome",.5),re.during(.8,u=>Ln.on.value=Lt(u));let r=[97,"under"],o=Ln.mesh.position;tt.add(cn(ue(o.x,o.y-Ln.mesh.scale.y,o.z),(re.isTall,0),re.isTall?34:46),()=>({b:ln.of("silver")(r[0]),small:ln.of(r[1])}),"copper"),await St("stepThree","copper",.3);let a=0,l=u=>{for(;a<u&&a<78;){let d=mn()*Ms*2,f=mn()<.5?-1:1,[p,x]=[Re.x+f*(1.05+mn()*.85),Re.z+.9+Fi(d)*.5];vs.throw(a++,ue(Re.x+(mn()-.5)*.5,Re.y+2+mn()*1.4,Re.z+.15),ue((p-Re.x)*1.15,1.4+mn(),(x-Re.z)*1.1),wt(p,x)+.02+mn()*.12,Ln.silver.value),a%2&&Ut.coin(.8+Ln.silver.value*.25)}},c=(u,d,f,p)=>{let[x,g,m]=[e.value,Ln.silver.value,a];return re.during(f,_=>{e.value=at(x,u,Lt(_)),Ln.silver.value=at(g,d,Lt(_)),l(m+(p-m)*_)})},h=u=>{let d=ln.of("stepThree");return Of(1.2,d.indexOf(ln.of("cues").stepThree[u])/d.length*(fu[ln.language].stepThree-.6)-(re.time-kf))};tt.drop(s),re.wait(1.3).then(()=>r=[50,"in215"]),await c(.52,.5,h("late")-.2,34),re.wait(.9).then(()=>{r=[5,"in268"],s=tt.add(n,Yn("hollow"),"copper")}),gt.mood("dark",{loud:.46,open:560,seconds:2}),await c(.87,.05,2,78),await t,tt.drop(s),await re.during(1.1,u=>i.value=1-Lt(u)),await re.wait(.3)}async function yw(){let i=[["nora",-1.62,.35,1.35],["ida",-3.1,1.3,1.15],["jonas",2.35,.7,-1.25],["yuki",3.3,1.7,-1.05],["elif",-4.3,.2,1.4],["amara",1.5,2.6,-2.5]],e=i.map(([o])=>it[o]);await Xs(()=>{Cn="trust",Ln.mesh.visible=!1,e.forEach((o,a)=>{let[,l,c,h]=i[a];ji(o,Re.x+l,Re.z+c,h),a&&o.pose("reach",.8,{seconds:.01})}),e.forEach(o=>{for(let a=0;a<10;a++)o.update(.1)}),Si(ue(Re.x-3,Re.y+3.6,Re.z+7),13,[.75,.85,.95],0),Et.look("trust")},{out:.35,back:.6});let t=!0,n=ue();re.until(()=>(t&&e.forEach((o,a)=>a&&vs.lay(80+a,o.hand(o.rig?.giving>0?"left":"right",n).setY(n.y+.05),.05)),!t)),it.nora.pose("reach").reachFor(ue(Re.x-.86,Re.y+1.25,Re.z+.3)),await re.wait(1),await Ug(Ut.hollow,1),e.forEach((o,a)=>a&&o.lookAt(ue(Re.x,Re.y+1.6,Re.z)));let s=tt.add(cn(ue(Re.x+.1,Re.y+3.9,Re.z),re.isTall?72:128,0),Yn("hollow"),"copper");await re.wait(.8),gt.mood("tense",{loud:.26,open:520,seconds:2});let r=pi("trust",{rest:0});e.forEach((o,a)=>a&&o.lookAt(vs.all[80+a].at)),it.nora.reachFor(null).pose("stand"),await St("trust","rid",.9),tt.drop(s),t=!1,e.forEach((o,a)=>{a&&re.wait(a*.16).then(()=>{let l=vs.all[80+a].at,c=l.x+(Re.x-l.x)*.25;vs.throw(80+a,l.clone(),ue((c-l.x)*1.6,1.3,.5),wt(c,l.z+.35)+.03,.05),Ut.coin(.8),o.pose("stand",1,{seconds:.35})})}),re.during(2,o=>Qi.uniforms.crack.value=.35*Lt(o)),Ut.crack(.35),await re.wait(.7),e.forEach((o,a)=>{let[,l,c]=i[a],{position:h,rotation:u}=o.group,[d,f,p]=[h.x,h.z,u.y],x=1.35+(a?0:.7),g=Dg(l,c);o.lookAt(ue(Re.x,Re.y+2.4,Re.z)),re.during(1.6,m=>{h.x=d+l/g*x*Lt(m),h.z=f+c/g*x*Lt(m),h.y=wt(h.x,h.z),u.y=p,o.speed=m<1?.9:void 0,o.pose(m<.96?"walk":"stand",1,{seconds:.3})})}),await St("trust","worth",.1),Ut.crack(.6),Et.shake(.4),re.during(1.2,o=>Qi.uniforms.crack.value=at(.35,1,o)),await r,Ut.crack(1),Ut.rumble(),Et.shake(1),gt.mood("dark",{loud:.32,open:460,seconds:1}),Qi.fall(),await re.wait(3.1)}async function vw(){let i=[it.elif,it.all[3],it.amara,it.all[5],it.jonas,it.all[9],it.yuki,it.all[11],it.nora],e=ue(et.x,wt(et.x,et.z)+1.36,et.z),t=f=>ue(et.x+Fi(f)*.48,e.y-.5,et.z+gr(f)*.46),n=i.map((f,p)=>.95+p/(i.length-1)*(Ms*2-1.9));Ws.ready("bitcoin","honest","take","next"),await Xs(()=>{Cn="bitcoin",Ws.noSteps(),Ko(),vs.clear(),Ct.checkers=Ct.far=1,i.forEach((f,p)=>{let x=n[p];ji(f,et.x+Fi(x)*Lg*.62,et.z+gr(x)*Lg*.62,x+Ms)}),Si(ue(et.x+1.4,e.y+1.5,et.z+2.6),7,[1,.72,.42],1.1),Et.look("ring")},{out:.7,back:.9}),gt.mood("hope",{loud:.34,open:760,seconds:2.5}),fr.set({loud:.025,frequency:420},2);let s=0,r=!0;(async()=>{for(;r;){let f=s*4%i.length,p=i[f],x=t(n[f]);if(p.reachFor(x).pose("reach",1,{seconds:.45}),await re.wait(.42),!r)break;Zo.touch(x,.9),Ut.touch(f),await re.wait(.16),p.reachFor(null).pose("stand",1,{seconds:.6}),s++}})();let o=pi("bitcoin",{rest:.7});await St("bitcoin","rule",.3);let a=tt.add(cn(e,0,re.isTall?-130:$o()?-120:-118),_u("million","never"),"money big");await St("bitcoin","law",.2),Et.look("many",3),await St("bitcoin","holds",0),tt.drop(a);let l=gu.lamps.reduce((f,p)=>{let x=Et.on(p);return Lf(x.x-re.W*.72)<Lf(Et.on(f).x-re.W*.72)?p:f}),c=tt.add(cn(l,0,-64),Yn("checks"));await St("bitcoin","refuse",.9),tt.drop(c),Et.look("ring",1.6),r=!1,ys.mesh.visible=!0,i.forEach(f=>f.reachFor(null).lookAt(ys.mesh).pose("stand")),await re.during(.55,f=>ys.mesh.position.set(e.x,e.y+.1+1.6*(1-f*f),e.z)),Ut.full();let h="oneMore",u=tt.add(cn(()=>ys.mesh.position,0,-78),()=>({b:ln.of(h)}),"no");await re.wait(.7),h="refused",Ut.refuse();for(let f=0;f<8;f++)Zo.touch(t(n[f]),.8);re.during(.9,f=>Ct.lanterns=1+.9*Fi(f*Ms));let d=ue(e.x+.95,wt(e.x+.95,e.z+1.1)-.02,e.z+1.1);await re.during(.75,f=>{ys.mesh.position.set(at(e.x,d.x,f),at(e.y+.1,d.y,f**2.2),at(e.z,d.z,f)),ys.mesh.rotation.set(f*5,0,-f*4)}),Ut.lump(.3),await o,tt.drop(u)}async function Mw(){Cn="honest";let i=ue(et.x,wt(et.x,et.z)+.95,et.z);await Xs(()=>{Ko(),ys.mesh.visible=!1,ji(it.ida,et.x+1.15,et.z+.75,-2.15+Ms*.13),ji(it.children[1],et.x+1.75,et.z+.55,-2),ji(it.all[3],et.x-1.75,et.z-.7,1.1),ji(it.jonas,et.x-1.35,et.z-1.5,.75),Si(ue(et.x+2.2,i.y+1.6,et.z+3),12,[.66,.82,.95],0),Et.look("alone")},{out:.45,back:.8}),gt.mood("alone",{loud:.3,open:420,seconds:2}),fr.set({loud:.07,frequency:360},1.5),yu(Ct,"lanterns",.35,3);let e=pi("honest",{rest:1.2});await re.wait(.9),it.ida.lookAt(i).reachFor(ue(et.x+.35,i.y+.12,et.z+.2)).pose("reach",1,{seconds:1.1}),Ut.hands(),await St("honest","rescue",.1),tt.add(cn(i,re.isTall?0:-20,re.isTall?-190:-165),Yn("noHelp"),"no"),it.jonas.lookAt(it.ida),it.all[3].lookAt(it.ida),await e}async function bw(){await Xs(()=>{Cn="take",Hr("dawn"),eu(-.98,.1,-.75,-.7),Ko(),Ct.checkers=Ct.far=Ct.lookers=0,Ct.lanterns=1,Xe.settle(0,.9);for(let[n,s]of Xe.seats.entries())s.goal=s.twist=n%4===1?5:(s.luck-.5)*2,s.spin=.4*(s.luck-.5);Xe.fill(3),en.shut=1,Xe.air=.05;for(let n of Xe.seats)n.was.x-=.0016;bs.all.forEach(n=>Object.assign(n,{shut:1})),Si(ue(Re.x+5,Re.y+3.6,Re.z+5),16,[1,.78,.58],0),Et.look("take")},{out:.8,back:1.6}),gt.mood("warm",{loud:.4,open:820,seconds:3}),fr.set({loud:.03,frequency:420},2);let i=pi("take",{rest:1.3});await re.wait(.9);let e=tt.add(cn(ue(0,10.9,0),re.isTall?-10:0,re.isTall?-8:-20),_u("tooLittle","ofDebt"),"money end");await St("take","stone",.1);let t=tt.add(cn(ue(Re.x,Re.y+2.5,Re.z),0,re.isTall?-44:-52),_u("tooMuch","thatKeeps"),"copper end");await i,await re.wait(.5),tt.drop(e,t)}async function ww(){await Xs(()=>{Cn="next",eu(),Ll.shut=0,Ct.loaves=5,ji(it.ida,10.35,7.55,2.85),it.ida.lookAt(it.baker),Tl(it.baker,11.35,4.75,-.35).lookAt(it.ida),Si(ue(9.6,2.8,8.9),9,[1,.72,.42],.6),Et.look("next")});let i=pi("next",{rest:1.4});await re.wait(1.2);let e=tt.add(cn(()=>it.ida.head(Vt),re.isTall?0:-20,-64),Yn("minutes"),"money");it.baker.pose("stand").over("reach",.8),await i,tt.drop(e),await ln.end({from:()=>Et.on(Ll.lamp(Vt),Xr(re.W,re.H)*.08)}),Cn="over"}document.fonts?.load?.("400 24px Fraunces").catch(()=>{});await re.start(Pi);globalThis.film=Object.assign(re,{async to(i,e=240){re.isBlind=!0;let t=!1;for(let n=0;n<e&&!(t=!!i());n+=.05)await re.run(.05,.05);return re.isBlind=!1,t},words:ln,ride:Xe,bank:en,central:wn,stalls:bs,stone:Qi,coin:Ln,coins:vs,money:Jo,flow:Ht,show:Ct,folk:it,eye:Et,lens:Di,labels:tt,setHour:Hr,key:Ki,world:on,organ:Kt});Object.defineProperties(re,{act:{get:()=>Cn},line:{get:()=>document.getElementById("together-line").classList.contains("shown")?document.getElementById("together-line").textContent:""},isTouched:{get:()=>Ng}});await lw();await cw();await hw();await uw();await pw();await mw();await gw();await xw();await _w();await yw();await vw();await Mw();await bw();await ww();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
