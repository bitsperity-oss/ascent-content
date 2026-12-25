// A heart lies under the page. It beats against the paper, and every line of the text goes up with it.
import { THREE, world } from "../stage.js";
import { PAPER, paper } from "../page.js";
import { createPortal } from "./portal.js";

const SEE = `
uniform float squeeze, wave;
float web(vec2 p){ float a = abs(texture2D(noise, p).r - .5), b = abs(texture2D(noise, p * 2.3 + .4).g - .5); return exp(-a * 42.) * .9 + exp(-b * 34.) * .4; }
vec3 seen(vec2 h, vec3 ray){
  vec3 c = vec3(.10,.006,.012) * (1.1 - .5 * length(h)); vec2 to = -ray.xy / ray.z;
  for (int k = 0; k < 4; k++) { float d = 1.2 + float(k) * .9; vec2 q = h - to * d * .5; float w = web(q * (.10 + .035 * float(k)) + float(k) * .31 + vec2(0., time * .001));
    float r = length(q) * (.7 + .2 * float(k)); float beat_ = exp(-pow((r - wave) * 2.2, 2.));
    c += (vec3(.55,.035,.030) * (.35 + .4 * squeeze) + vec3(2.4,.42,.16) * beat_) * w * exp(-float(k) * .55) * .8; }
  c += vec3(.55,.06,.03) * exp(-dot(h, h) * 2.2) * (.25 + .8 * squeeze);
  return c;
}`;
const NOISE = `
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return n3(p)*.5+n3(p*2.1+3.)*.25+n3(p*4.3+9.)*.125+n3(p*8.9)*.06;}`;

export function createHeart(i, word, buffer) {
  const [squeeze, wave] = [{ value: 0 }, { value: 9 }];
  const { mesh, uniforms } = createPortal(i, word, SEE, { squeeze, wave });
  const [corners, sides] = new Uint32Array(buffer, 0, 2);
  const round = (bytes) => Math.ceil(bytes / 4) * 4;
  const [a, b] = [8 + round(corners * 6), 8 + round(corners * 6) + round(corners * 4)];
  const g = new THREE.BufferGeometry();
  // Measured in 1/32000 of a metre
  g.setAttribute("position", new THREE.BufferAttribute(Float32Array.from(new Int16Array(buffer, 8, corners * 3), (x, k) => x / 32000 - [0, 0, 0.05][k % 3]), 3));
  g.setAttribute("bone", new THREE.BufferAttribute(new Int8Array(buffer, a, corners * 4), 4, true));
  g.setAttribute("part", new THREE.BufferAttribute(Float32Array.from({ length: corners }, (_, k) => new Int8Array(buffer, a, corners * 4)[k * 4 + 3]), 1));
  g.setIndex(new THREE.BufferAttribute(new Uint16Array(buffer, b, sides), 1));
  const place = new THREE.Matrix4();
  const muscle = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: { ...uniforms, place: { value: place } },
    side: THREE.DoubleSide,
    vertexShader: `attribute vec4 bone; attribute float part; uniform float squeeze; uniform mat4 place; varying vec3 vN,vP,vO; varying float kind;
vec3 bend(vec3 p,float w,vec3 base,vec3 axis,float along){ vec3 on=base+axis*along; vec3 r=p-on;
 float a=(squeeze*.42*w)*(along/.09); float c=cos(a),s=sin(a); r=r*c+cross(axis,r)*s+axis*dot(axis,r)*(1.-c); r*=1.-.2*squeeze*w+.045*w*(1.-squeeze);
 return base+axis*(along*(1.-.12*squeeze*w))+r; }
void main(){ kind=part; vec3 n=normalize(bone.xyz); vec3 base=vec3(.004,.468,-.058),axis=normalize(vec3(.735,-.668,.06));
 vec3 p=position; float along=dot(p-base,axis); float w=smoothstep(-.012,.045,along); if(kind>.5&&kind<2.5)w=0.;
 vO=p; vec3 q=bend(p,w,base,axis,along); if(kind>4.5)q+=n*.0035*squeeze; if(kind>.5&&kind<1.5)q+=n*.0016*squeeze*smoothstep(.36,.46,p.y);
 vN=normalize(mat3(place)*n); vec4 v=place*vec4(q,1.); vP=v.xyz; gl_Position=projectionMatrix*viewMatrix*v; }`,
    fragmentShader: `uniform float squeeze; varying vec3 vN,vP,vO; varying float kind; uniform float life; ${PAPER} ${NOISE}
void main(){ vec3 n=normalize(vN); if(!gl_FrontFacing)n=-n;
 vec3 face=normalize(cross(dFdx(vP),dFdy(vP))); if(kind>.5&&kind<2.5)n=normalize(mix(face,n,smoothstep(.55,.9,dot(n,face)))); vec3 v=normalize(eye-vP);
 vec3 axis=normalize(vec3(.735,-.668,.06)); vec3 r=vO-vec3(.004,.468,-.058); float along=dot(r,axis); vec3 c=r-axis*along; float turn_=atan(dot(c,vec3(.06,0.,-.735)),dot(c,vec3(.67,.735,0.)));
 float strand=n3(vec3(cos(turn_)*3.+along*20.,sin(turn_)*3.,along*300.+turn_*22.)); float strand2=n3(vec3(turn_*4.,along*760.+turn_*60.,2.)); float blot=fbm(vO*62.);
 vec3 flesh=vec3(.34,.016,.022); flesh*=.62+.42*strand+.2*strand2; flesh=mix(flesh,flesh*vec3(1.5,1.05,.9)+vec3(.045,.018,.008),smoothstep(.42,.72,blot)*.6); flesh*=.5+.5*smoothstep(.2,.55,fbm(vO*26.+4.));
 vec3 skin=flesh; float glow_=.55;
 if(kind>4.5){skin=vec3(.30,.024,.035)*(.75+.5*blot);} else if(kind>3.5){skin=vec3(.13,.04,.16);glow_=.12;} else if(kind>2.5){skin=vec3(.70,.13,.05);glow_=1.;} else if(kind>1.5){skin=vec3(.12,.036,.09)*(.8+.4*blot);glow_=.22;} else if(kind>.5){skin=vec3(.50,.13,.09)*(.8+.4*blot);glow_=.75;}
 vec3 bump=vec3(strand-.5,strand2-.5,blot-.5)*(kind<.5?.3:.16); n=normalize(n+bump*.55);
 vec3 key=normalize(vec3(-.45,.72,.62)),rim=normalize(vec3(.88,.25,-.30));
 float ndv=max(dot(n,v),0.),wrap=max((dot(n,key)+.35)/1.35,0.);
 vec3 light=vec3(2.5,2.0,1.7)*pow(wrap,1.35)+vec3(.70,.13,.09)*max(dot(n,vec3(-.2,-.9,.3))*.5+.5,0.)*.6+vec3(.35,.10,.16)*max(dot(n,rim),0.)*1.6;
 vec3 o=skin*light; vec3 h=normalize(key+v); float nh=max(dot(n,h),0.); o+=vec3(1.,.90,.84)*(pow(nh,110.)*1.5+pow(nh,16.)*.07);
 h=normalize(rim+v); o+=vec3(1.,.45,.38)*pow(max(dot(n,h),0.),30.)*.4;
 float thin=pow(1.-ndv,1.7); o+=vec3(1.5,.13,.045)*glow_*(.07+.8*thin)*(.45+.75*squeeze)*(.6+.5*strand);
 // It lies in the dark of the hole: only what comes to the light has colour.
 o*=mix(.20,1.,smoothstep(-6.2,-.6,vP.z)); float d=outside(vP.xy+KEY.xy*max(-vP.z,0.)*.55,${i}); o*=mix(.45,1.,smoothstep(.2,-1.2,d));
 gl_FragColor=vec4(o,1.); }`,
  }));
  muscle.frustumCulled = false;
  muscle.renderOrder = -3;
  let t = 0;
  let phase = 0;
  let beats = 0;
  let isOpen = false;
  const rate = { now: 62 };
  const [spin, middle, put] = [new THREE.Euler(), new THREE.Vector3(), new THREE.Matrix4()];
  return {
    parts: [mesh, muscle],
    light: [1.0, 0.16, 0.1],
    rate,
    onBeat: () => {},
    /** `push` 0 to 1: how hard it knocks at the page from below. */
    tick(dt, push, open) {
      t += dt;
      uniforms.t.value = t;
      isOpen ||= open > 0;
      muscle.visible = mesh.visible = isOpen;
      phase += (dt * rate.now) / 60;
      if (phase >= 1) {
        phase -= 1;
        beats++;
        this.onBeat(beats);
      }
      const s = (phase * 60) / rate.now;
      // The chambers press together quickly and let go slowly.
      squeeze.value = s < 0.13 ? Math.sin((s / 0.13) * Math.PI * 0.5) : Math.exp(-((s - 0.13) ** 2) / 0.022) * 0.999;
      wave.value = s * 3.2;
      paper.beat.value.set(word.x, word.y, push * 0.85 * Math.exp(-s * 1.7) * Math.min(1, s * 14), 1 + s * 26);
      const size = word.radius * 9.4 * (0.9 + 0.1 * open);
      spin.set(0.10 + Math.sin(t * 0.4) * 0.06, Math.sin(t * 0.31) * 0.34 - 0.15, 0);
      place.makeRotationFromEuler(spin).scale(middle.set(size, size, size));
      put.makeTranslation(-0.032, -0.462, 0.05);
      place.multiply(put);
      middle.set(word.x, word.y - 0.1, -3.4 + squeeze.value * 0.5 + open * 0.9);
      place.setPosition(middle.x + place.elements[12], middle.y + place.elements[13], middle.z + place.elements[14]);
      paper.glow.value[i].multiplyScalar(0.55 + 0.75 * squeeze.value);
      void world;
    },
    get beats() { return beats; },
  };
}
