// Everything that is only light: the dark with the window in it, the signs, the beam that writes them, the dust, Plumb, the sheets of paper.
import { CIRCLES } from "./keys.js";

const DATA = "uniform mat4 view;uniform sampler2D figures;layout(location=0)in vec4 m0;layout(location=1)in vec4 m1;layout(location=2)in vec4 m2;layout(location=3)in vec4 how;layout(location=4)in vec4 color;";
const CURVE = `const float TAU=6.2831853;
vec2 at(int row,int line,float t){vec2 s=vec2(0.);for(int k=0;k<${CIRCLES};k++){vec4 c=texelFetch(figures,ivec2(line*${CIRCLES}+k,row),0);float a=c.z*t*TAU,x=cos(a),y=sin(a);s+=vec2(c.x*x-c.y*y,c.x*y+c.y*x);}return s;}
vec3 put(vec2 p){vec4 q=vec4(p,0.,1.);return vec3(dot(m0,q),dot(m1,q),dot(m2,q));}`;
const PARTS = 300;

export function createLight(g, most = 256) {
  const { gl } = g;
  const back = g.program("dark", "out vec2 uv;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}", `in vec2 uv;out vec4 o;uniform vec2 at,size;uniform float glow,pane,time,warm;uniform sampler2D fibre;
    void main(){float a=size.x/size.y;vec2 p=(uv-at)*vec2(a,1.);float d=length(p);
    vec3 c=vec3(.0007,.0011,.0032)+vec3(.0006,.0014,.0046)*smoothstep(1.2,.0,d);
    c+=vec3(.0022,.0065,.026)*glow*exp(-d*d*7.)+vec3(.012,.0056,.0016)*warm*exp(-d*d*9.);
    // The light of the window, lying on the velvet far behind.
    vec2 q=(uv-vec2(.5,.52))*vec2(a,1.);q=vec2(q.x+q.y*.55-.16,q.y-q.x*.16+.02);q/=max(.75,min(1.25,a))*mix(1.,1.75,clamp((pane-1.)/1.6,0.,1.));
    vec2 b=abs(q)-vec2(.30,.44);float s=smoothstep(.16,-.10,b.x)*smoothstep(.16,-.10,b.y);s*=1.-.62*smoothstep(.075,.0,abs(q.x))*1.;s*=1.-.62*smoothstep(.075,.0,abs(q.y-.07));
    float nap=texture(fibre,uv*vec2(a,1.)*2.3).g*.6+texture(fibre,uv.yx*vec2(1.,a)*3.1+.3).g*.6;
    c+=vec3(.0062,.0082,.0140)*s*pane*(.55+.7*nap);c+=vec3(.0010,.0018,.0052)*max(0.,pane-1.)*smoothstep(1.3,.2,d)*(.3+nap);c*=.9+.2*nap;o=vec4(c,1.);}`);

  const ribbon = g.program("sign", `${DATA}uniform vec2 screen;uniform vec3 eye;uniform float wide;out vec4 vC;out float vS;${CURVE}
    void main(){int i=gl_VertexID>>1,line=i>${PARTS}?1:0;float t=float(i-line*${PARTS + 1})/${PARTS}.;float side=float(gl_VertexID&1)*2.-1.;
    int row=int(how.x+.5);vec2 p=at(row,line,t),q=at(row,line,t+.0012);
    vec4 a=view*vec4(put(p),1.),b=view*vec4(put(q),1.);vec2 d=(b.xy/b.w-a.xy/a.w)*screen;d=normalize(d+1e-6);
    float pen=how.y*1.12-float(line)*.10;float on=smoothstep(pen,pen-.012,t);float hot=exp(-max(0.,pen-t)*26.)*step(t,pen)*step(pen,1.01);
    float w=wide*(1.+hot*1.6)*(line==1?.8:1.)*how.w;a.xy+=vec2(-d.y,d.x)*side*w/screen*2.*a.w;
    {vec3 w=put(p);vec4 n=view*vec4(w+normalize(eye-w)*.34,1.);a.z=n.z/n.w*a.w;}
    vS=side;vC=vec4(mix(color.rgb,vec3(1.,.95,.86),hot*.7)*how.z*on*(1.+hot*4.)*(line==1?.75:1.),1.);gl_Position=a;
    if(i==${PARTS}||i==${PARTS + 1}){if((i==${PARTS}&&side>0.)||(i==${PARTS + 1}&&side<0.))vC=vec4(0.);if(i==${PARTS}&&side>0.)gl_Position=vec4(0.,0.,-9.,1.);if(i==${PARTS + 1}&&side<0.)gl_Position=vec4(0.,0.,-9.,1.);}}`,
  "in vec4 vC;in float vS;out vec4 o;void main(){float a=exp(-vS*vS*9.)*1.3+.20*exp(-vS*vS*1.6)*(1.-vS*vS);o=vec4(vC.rgb*a,0.);}");

  // A fan from the stone to the last pieces of the line: the beam that writes, with the trace it leaves in the air.
  const veil = g.program("veil", `${DATA}uniform vec3 from;out vec4 vC;out float vK;${CURVE}
    void main(){int tri=gl_VertexID/3,c=gl_VertexID%3;int line=tri>=${PARTS}?1:0;float t=(float(tri-line*${PARTS})+(c==2?1.:0.))/${PARTS}.;int row=int(how.x+.5);
    float pen=how.y*1.12-float(line)*.10;float age=max(0.,pen-t);float on=step(t,pen)*(exp(-age*15.)+exp(-age*110.)*5.);
    vec3 w=c==0?from:put(at(row,line,t));vK=c==0?1.:0.;vC=vec4(color.rgb*on*how.w*how.z,1.);gl_Position=view*vec4(w,1.);}`,
  "in vec4 vC;in float vK;out vec4 o;void main(){o=vec4(vC.rgb*(.05+.16*vK*vK+.03*vK),0.);}");

  const dust = g.program("dust", `uniform mat4 view;uniform vec3 eye,stone,wind;uniform float time,ratio,much;uniform vec4 lit;out float vL;out vec3 vC;
    float h(float n){return fract(sin(n)*43758.5453);}
    void main(){float i=float(gl_VertexID);vec3 r=vec3(h(i*1.7+.3),h(i*2.9+1.1),h(i*4.1+2.7));vec3 p=fract(r+wind*(.3+.7*h(i))+vec3(sin(time*.11+i),cos(time*.09+i*1.3),sin(time*.07+i*2.1))*.03);
    p=(p-.5)*vec3(7.,6.,5.)+vec3(0.,.3,.6);float d=distance(p,stone);float a=h(i*7.7);
    float beam=smoothstep(.55,.0,abs(p.x+p.y*.75-p.z*.35+.25));vL=(.07+.55*beam+lit.x/(.12+d*d*2.))*(.35+.65*sin(time*(.5+a)+i))*much;
    vC=mix(vec3(.45,.62,1.),vec3(1.,.72,.40),lit.y*exp(-d*d*1.5));vec4 q=view*vec4(p,1.);gl_Position=q;gl_PointSize=clamp(ratio*(5.+11.*a*a)/q.w*2.1,1.,9.*ratio);}`,
  "in float vL;in vec3 vC;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;o=vec4(vC*vL*(1.-r)*(1.-r)*.55,0.);}");

  // Flat things that stand in the picture: Plumb (kind 0), a sheet (1), the flash that goes round a thing (2).
  const flat = g.program("flat", "uniform mat4 view;uniform mat4 place;out vec2 uv;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;uv=p;gl_Position=view*place*vec4(p,0.,1.);}", `in vec2 uv;out vec4 o;uniform int kind;uniform sampler2D paper;uniform float light,time,ratio;uniform vec4 lamp;
    float seg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,r=b-a;return length(q-r*clamp(dot(q,r)/dot(r,r),0.,1.));}
    void main(){
    if(kind==0){// Plumb: a plumb bob with flat sides, a cap, a thread, and a light at its point
    vec2 p=uv;vec2 q=vec2(abs(p.x),p.y);float px=length(fwidth(p))*.75;
    float d=min(seg(q,vec2(.115,.40),vec2(.27,.20)),seg(q,vec2(.27,.20),vec2(0.,-.42)));d=min(d,seg(q,vec2(0.,.40),vec2(.115,.40)));
    float cap=min(min(seg(q,vec2(.062,.40),vec2(.054,.50)),seg(q,vec2(0.,.50),vec2(.054,.50))),1.);
    float inner=min(min(seg(p,vec2(-.27,.20),vec2(-.05,.165)),seg(p,vec2(-.05,.165),vec2(.27,.20))),min(seg(p,vec2(-.05,.165),vec2(0.,-.42)),min(seg(p,vec2(-.05,.165),vec2(-.115,.40)),seg(p,vec2(-.05,.165),vec2(.115,.40)))));
    float in_=step(p.y,.40)*step(-.42,p.y)*smoothstep(px,-px,q.x-(p.y>.20?mix(.27,.115,(p.y-.20)/.20):.27*(p.y+.42)/.62));in_=max(in_,step(.40,p.y)*step(p.y,.50)*step(q.x,.058));
    float line=smoothstep(px*2.4,0.,min(d,cap))+.55*smoothstep(px*1.7,0.,inner);
    float left=smoothstep(.10,-.12,p.x+.05+.10*(p.y));vec3 body=in_*(left*vec3(.42,.17,.035)*(.45+.9*smoothstep(-.4,.4,p.y))+(1.-left)*vec3(.018,.045,.20))*.42;
    float h=abs(fract((p.y*1.7+p.x*(p.x<-.05?.5:-.35))*17.)-.5)*2.;body*=.55+.9*smoothstep(.45,.75,h);
    vec3 c=vec3(1.,.66,.26)*line+body;c+=vec3(1.,.66,.26)*smoothstep(px*1.6,0.,abs(p.x))*step(.50,p.y)*smoothstep(1.,.55,p.y);
    vec2 l=p-vec2(0.,-.44);float r=dot(l,l);c+=(vec3(1.,.90,.70)*.0011/(r+.0005)+vec3(1.,.64,.28)*exp(-r*16.)*.38)*light*smoothstep(1.,.7,length(uv));o=vec4(c,in_*.9);}
    else if(kind==1){vec4 t=texture(paper,uv*vec2(.5,-.5)+.5);vec2 e=smoothstep(vec2(1.),vec2(.985),abs(uv));float in_=e.x*e.y;
    float l=lamp.z*exp(-dot(uv-lamp.xy,uv-lamp.xy)*1.1);vec3 c=vec3(.020,.024,.040)*(1.+.5*uv.y)+t.rgb*(.20+.85*l)+vec3(.30,.18,.07)*l*.18;
    vec2 q=abs(abs(uv)-.985);float rim=smoothstep(.014,.0,min(q.x,q.y));c+=vec3(1.,.70,.32)*rim*(.16+.5*l);o=vec4(c*light*in_,in_*light);}
    else{float r=length(uv);float d=abs(r-lamp.x);float px=fwidth(r)*1.4;o=vec4(lamp.yzw*light*(.16*smoothstep(px*2.5,0.,d)+.30*exp(-d*(r<lamp.x?9.:34.)))*smoothstep(1.,.9,r),0.);}}`);

  // A slab of polished dark stone with a picture of the app cut into it. The light runs over it from one side and stays in the lines.
  const slab = g.program("slab", `uniform mat4 view,place;uniform vec2 shape;out vec2 uv;out vec3 vW;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;uv=p*(shape+.10);vec4 w=place*vec4(uv,0.,1.);vW=w.xyz;gl_Position=view*w;}`, `in vec2 uv;in vec3 vW;out vec4 o;uniform sampler2D paper,after,fibre;uniform vec2 shape;uniform vec3 eye,from,windowDir,face;uniform float come,sweep,changed,press,ratio;uniform vec4 button;
    float front2(vec2 t){return (t.x+(.5-t.y)*.10)-(changed*1.3-.12);}
    vec3 pic(vec2 t){return mix(texture(after,t).rgb,texture(paper,t).rgb,smoothstep(-.02,.02,front2(t)));}
    float box(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
    void main(){float d=box(uv,shape,.075);float px=fwidth(d);float in_=smoothstep(px,-px,d);
    vec2 inner=shape-.10;vec2 t=(uv/inner)*vec2(.5,-.5)+.5;bool isIn=all(greaterThan(t,vec2(0.)))&&all(lessThan(t,vec2(1.)));
    vec2 e=vec2(.0016,.0016*shape.x/shape.y);vec3 c=isIn?pic(t):vec3(0.);float l=dot(c,vec3(.33));
    float lx=isIn?dot(pic(t+vec2(e.x,0.))-pic(t-vec2(e.x,0.)),vec3(.33)):0.,ly=isIn?dot(pic(t+vec2(0.,e.y))-pic(t-vec2(0.,e.y)),vec3(.33)):0.;
    // polished: the edge is round, the window lies in it, veins run through it
    float edge=smoothstep(-.05,0.,d);vec2 out_=normalize(vec2(dFdx(d),dFdy(d))+1e-6);
    vec3 v=normalize(vW-eye);vec3 n=normalize(face+vec3(out_*edge*.8,0.)+vec3(-lx,ly,0.)*.35);vec3 r=reflect(v,n);
    float vein=texture(fibre,uv*vec2(.21,.33)+vec2(uv.y*.12,0.)).r*texture(fibre,uv.yx*.23+.4).b;
    vec3 base=vec3(.0055,.0075,.014)+vec3(.010,.016,.040)*smoothstep(.22,.5,vein);
    float wx=dot(r,normalize(windowDir+vec3(.25,-.2,.1)));base+=vec3(.045,.062,.11)*smoothstep(.90,.985,wx)*(.4+.6*smoothstep(.93,.96,wx));
    base+=vec3(.55,.66,.95)*edge*pow(max(0.,dot(n,normalize(windowDir))),5.)*.5+vec3(1.,.62,.24)*smoothstep(px*2.4,0.,abs(d+px*1.5))*.28;
    // the light that runs over it
    float x=(uv.x/shape.x*.5+.5)+uv.y*.10;float pass=sweep*1.35-.15;float lit=smoothstep(pass,pass-.10,x);float front=exp(-pow((x-pass)*14.,2.));
    vec2 far=vW.xy-from.xy;float near=1./(1.+dot(far,far)*.12);
    vec3 cut=pow(c,vec3(2.1))*1.45;
    vec3 light=cut*lit*(.75+.6*near)+cut*front*vec3(5.,3.6,2.)+vec3(.05,.035,.02)*front;
    light+=vec3(1.,.80,.5)*max(0.,(lx-ly)*.9)*lit*.5;
    float ask=isIn?smoothstep(-.02,.02,front2(t)):0.;float on=box((t-button.xy)*vec2(shape.x/shape.y,1.)*2.,button.zw*vec2(shape.x/shape.y,1.),.05);
    if(isIn&&changed>0.&&changed<1.){float w=exp(-pow(front2(t)*16.,2.));light+=cut*w*vec3(5.,3.6,2.)+vec3(.05,.035,.02)*w;}
    light+=vec3(1.,.72,.34)*(exp(-max(0.,on)*22.)*step(0.,on)*press*.55+smoothstep(.02,-.05,on)*max(0.,press-1.)*.8)*lit*ask;
    o=vec4((base+light)*come*in_,in_*come);}`);

  const figures = g.texture({ width: CIRCLES * 2, height: most, inner: gl.RGBA32F, type: gl.FLOAT, filter: gl.NEAREST });
  const each = new Float32Array(most * 20);
  const buffer = g.buffer(each.byteLength, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW);
  const wired = gl.createVertexArray();
  gl.bindVertexArray(wired);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  for (let i = 0; i < 5; i++) {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 80, i * 16);
    gl.vertexAttribDivisor(i, 1);
  }
  gl.bindVertexArray(null);
  const add = () => {
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.depthMask(false);
  };
  const done = () => {
    gl.disable(gl.BLEND);
    gl.depthMask(true);
  };
  return {
    back(uniforms) {
      gl.disable(gl.DEPTH_TEST);
      back.use(uniforms);
      g.fill();
      gl.enable(gl.DEPTH_TEST);
    },
    write(row, figure) {
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, figures);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, row, CIRCLES * 2, 1, gl.RGBA, gl.FLOAT, figure);
    },
    /** list: { m: Matrix4 of the plane of the sign, row, pen 0 to 1, glow, wide, beam, tint }. The ones with a beam are drawn with their fan. */
    signs(list, { view, eye, screen, wide, from }) {
      list = list.filter(({ pen, glow }) => pen > 0 && glow > 0.002);
      if (list.length === 0) return;
      const fill = (some, isFan) => {
        some.forEach(({ m, row, pen, glow, wide = 1, beam = 0, tint = [1, 0.66, 0.26] }, i) => {
          const e = m.elements;
          for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) each[i * 20 + r * 4 + k] = e[k * 4 + r];
          each.set([row, pen, glow, isFan ? beam : wide, ...tint, 0], i * 20 + 12);
        });
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, each.subarray(0, some.length * 20));
        gl.bindVertexArray(wired);
      };
      add();
      fill(list, false);
      ribbon.use({ view, eye, figures, screen, wide });
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (PARTS + 1) * 4, list.length);
      for (const one of list.filter(({ beam }) => beam > 0.002)) {
        fill([one], true);
        veil.use({ view, figures, from: one.from ?? from });
        gl.drawArraysInstanced(gl.TRIANGLES, 0, PARTS * 6, 1);
      }
      gl.bindVertexArray(null);
      done();
    },
    dust(uniforms, count = 260) {
      add();
      dust.use(uniforms);
      gl.bindVertexArray(g.blank);
      gl.drawArrays(gl.POINTS, 0, count);
      done();
    },
    slab(uniforms) {
      add();
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      slab.use(uniforms);
      gl.bindVertexArray(g.blank);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      done();
    },
    flat(uniforms, isSolid) {
      add();
      if (isSolid) gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      flat.use(uniforms);
      gl.bindVertexArray(g.blank);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      done();
    },
  };
}

/** What Plumb gets to see: two drawings of a footbridge and one letter, in light on dark paper. */
export function drawSheets(g) {
  const paper = (draw) => {
    const canvas = Object.assign(document.createElement("canvas"), { width: 1024, height: 720 });
    const c = canvas.getContext("2d");
    c.fillStyle = "#000";
    c.fillRect(0, 0, 1024, 720);
    c.strokeStyle = "rgb(255 214 150)";
    c.lineCap = "round";
    c.lineJoin = "round";
    const line = (points, wide = 3, much = 1) => {
      c.globalAlpha = much;
      c.lineWidth = wide;
      c.beginPath();
      points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
      c.stroke();
    };
    const curve = (fn, from, to, wide, much) => line(Array.from({ length: 81 }, (_, i) => fn(from + ((to - from) * i) / 80)), wide, much);
    draw(c, line, curve);
    return g.texture({ from: canvas, mips: true });
  };
  const arch = (x) => 330 + 0.00072 * (x - 512) ** 2;
  return [
    paper((c, line, curve) => {
      curve((x) => [x, arch(x)], 130, 894, 6);
      curve((x) => [x, arch(x) + 26], 130, 894, 3);
      curve((x) => [x, arch(x) - 92], 130, 894, 3.4);
      curve((x) => [x, arch(x) - 60], 130, 894, 1.6, 0.6);
      for (let x = 150; x <= 880; x += 36.5) line([[x, arch(x)], [x, arch(x) - 96]], 2.4, 0.9);
      curve((x) => [x, 560 - 170 * (1 - ((x - 512) / 340) ** 2)], 172, 852, 5);
      for (let x = 212; x <= 812; x += 60) line([[x, arch(x) + 26], [x + (x < 512 ? 22 : -22), 560 - 170 * (1 - ((x + (x < 512 ? 22 : -22) - 512) / 340) ** 2)]], 2.2, 0.8);
      line([[60, 420], [130, 432], [150, 520], [196, 600], [214, 690]], 4, 0.8);
      line([[964, 420], [894, 432], [874, 520], [828, 600], [812, 690]], 4, 0.8);
      for (let i = 0; i < 9; i++) line([[66 + i * 9, 432 + i * 20], [40 + i * 14, 470 + i * 24]], 1.4, 0.4), line([[958 - i * 9, 432 + i * 20], [984 - i * 14, 470 + i * 24]], 1.4, 0.4);
      line([[130, 160], [894, 160]], 1.6, 0.6);
      for (const x of [130, 512, 894]) line([[x, 146], [x, 174]], 1.6, 0.6), line([[x - 7, 167], [x + 7, 153]], 2, 0.7);
    }),
    paper((c, line, curve) => {
      // A letter: lines of a hand that nobody else has to read.
      for (let row = 0; row < 8; row++) {
        const y = 150 + row * 58;
        const end = row === 0 ? 420 : row === 7 ? 560 : 830 + 40 * Math.sin(row * 2.1);
        curve((x) => [x, y + Math.sin(x * 0.19 + row) * 9 * (0.6 + 0.4 * Math.sin(x * 0.047 + row * 2)) + Math.sin(x * 0.083 + row * 3) * 5], 140, end, 2.6, 0.85);
      }
      curve((t) => [610 + 150 * t + 18 * Math.sin(t * 19), 610 - 26 * Math.sin(t * 9) * (1 - t)], 0, 1, 3.4, 1);
    }),
    paper((c, line, curve) => {
      // A joint of two beams, from near.
      line([[120, 250], [560, 250], [560, 380], [120, 380], [120, 250]], 5);
      line([[560, 180], [880, 90], [916, 214], [596, 306]], 5);
      line([[560, 380], [880, 540], [830, 660], [500, 480]], 5);
      line([[470, 200], [650, 200], [690, 315], [640, 440], [470, 440], [470, 200]], 3.4);
      for (const [x, y] of [[510, 250], [510, 390], [610, 240], [640, 316], [600, 400], [556, 316]]) {
        c.globalAlpha = 1;
        c.lineWidth = 3;
        c.beginPath();
        c.arc(x, y, 13, 0, 7);
        c.stroke();
        line([[x - 8, y], [x + 8, y]], 2);
      }
      for (let i = 0; i < 9; i++) line([[140 + i * 34, 262 + (i % 3) * 8], [300 + i * 18, 264 + (i % 3) * 8]], 1.2, 0.4), line([[130, 276 + i * 11], [440 - (i % 4) * 40, 275 + i * 11]], 1.1, 0.35);
      line([[120, 440], [470, 440]], 1.6, 0.6);
      for (const x of [120, 470]) line([[x, 426], [x, 454]], 1.6, 0.6);
      curve((t) => [250 + 90 * t, 500 + Math.sin(t * 20) * 8], 0, 1, 2.2, 0.8);
    }),
  ];
}

/** Pictures of the app, small enough to come along. */
export async function loadPicture(g, name) {
  const image = Object.assign(new Image(), { src: name });
  await image.decode();
  return { map: g.texture({ from: image, mips: true }), wide: image.naturalWidth, high: image.naturalHeight };
}
