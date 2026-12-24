// The heart, the vessels that leave it and the skin around them: one woman, measured, in metres.
import * as THREE from "three";

const STEP = 1 / 32000;
const MIDDLE = [0, 0, -0.05];
/** Where the heart is, and which way it points. */
export const HEART = new THREE.Vector3(0.036, 0.444, -0.05);
export const WOMB = new THREE.Vector3(-0.01, 0.062, -0.03);

export async function measured(address) {
  const buffer = await (await fetch(address)).arrayBuffer();
  const [corners, sides, nodes, dust] = new Uint32Array(buffer, 0, 4);
  let at = 16;
  const take = (Kind, many) => {
    const list = new Kind(buffer, at, many);
    at += Math.ceil(list.byteLength / 4) * 4;
    return list;
  };
  return {
    heart: { place: take(Int16Array, corners * 3), normal: take(Int8Array, corners * 4), index: take(Uint16Array, sides) },
    tree: { place: take(Int16Array, nodes * 3), from: take(Uint16Array, nodes), far: take(Uint16Array, nodes), wide: take(Uint8Array, nodes) },
    skin: { place: take(Int16Array, dust * 3), normal: take(Int8Array, dust * 4), far: take(Uint16Array, dust) },
  };
}
const metres = (list) => Float32Array.from(list, (x, i) => x * STEP + MIDDLE[i % 3]);

const NOISE = `
float hash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return noise(p)*.5+noise(p*2.1+3.)*.25+noise(p*4.3+9.)*.125+noise(p*8.9)*.06;}`;

export function flesh({ heart, tree, skin }) {
  const group = new THREE.Group();
  const shared = {
    time: { value: 0 },
    squeeze: { value: 0 }, // 0 wide, 1 pressed together
    fill: { value: 0 }, // blood in it
    life: { value: 0 }, // colour of the flesh
    touch: { value: new THREE.Vector3(0.05, 0.43, 0) },
    dent: { value: 0 },
    look: { value: new THREE.Vector3(0, 0, 1) },
    warm: { value: 0 },
    near: { value: 1 }, // 1 close to the heart, 0 the whole body
    reach: { value: 0 }, // how far the light gets, in metres of vessel
    pulses: { value: new Float32Array(5).fill(-1) },
    force: { value: new Float32Array(5) },
    pixel: { value: 1 },
    size: { value: new THREE.Vector2(1, 1) },
    calm: { value: 0 },
    flutter: { value: 0 },
    hush: { value: 0 }, // 1 when only the other one is looked at
  };

  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(metres(heart.place), 3));
  g.setAttribute("normal", new THREE.BufferAttribute(heart.normal, 4, true));
  g.setAttribute("part", new THREE.BufferAttribute(Float32Array.from({ length: heart.normal.length / 4 }, (_, i) => heart.normal[i * 4 + 3]), 1));
  g.setIndex(new THREE.BufferAttribute(heart.index, 1));
  const muscle = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: shared,
    side: THREE.DoubleSide,
    vertexShader: `attribute float part;uniform float squeeze,dent,time,flutter,fill;uniform vec3 touch,look;varying vec3 vN,vP,vO;varying float kind,low;${NOISE}
vec3 bend(vec3 p,float w,vec3 base,vec3 axis,float along){
 vec3 on=base+axis*along;vec3 r=p-on;
 // The heart does not only narrow, it wrings itself out.
 float a=(squeeze*.42*w)*(along/.09);float c=cos(a),s=sin(a);r=r*c+cross(axis,r)*s+axis*dot(axis,r)*(1.-c);
 r*=1.-.2*squeeze*w+.045*fill*w*(1.-squeeze);
 return base+axis*(along*(1.-.12*squeeze*w))+r;}
void main(){kind=part;vec3 n=normalize(normal);vec3 base=vec3(.004,.468,-.058),axis=normalize(vec3(.735,-.668,.06));
 vec3 p=position;float along=dot(p-base,axis);float w=smoothstep(-.012,.045,along);
 if(kind>.5&&kind<2.5)w=0.;
 low=along;vO=p;
 vec3 q=bend(p,w,base,axis,along);
 // The upper chambers fill while the lower ones empty.
 if(kind>4.5)q+=n*.0035*squeeze;
 if(kind>.5&&kind<1.5)q+=n*.0016*squeeze*smoothstep(.36,.46,p.y);
 q+=n*flutter*.0016*(noise(p*90.+time*9.)-.5)*w;
 float d=length(p-touch);float push=exp(-d*d/.00062);q-=look*push*dent*.013;q+=n*dent*.004*exp(-pow((d-.036)/.014,2.));
 float e=.35*push*dent;n=normalize(n-look*e*sign(dot(n,look)));
 vN=normalize(normalMatrix*n);vec4 v=modelViewMatrix*vec4(q,1.);vP=v.xyz;gl_Position=projectionMatrix*v;}`,
    fragmentShader: `uniform float squeeze,fill,life,time,warm,near;varying vec3 vN,vP,vO;varying float kind,low;${NOISE}
void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;
 // The walls of the big vessels are two skins close together. Where they meet, their own shape says how they lie.
 vec3 face=normalize(cross(dFdx(vP),dFdy(vP)));if(kind>.5&&kind<2.5)n=normalize(mix(face,n,smoothstep(.55,.9,dot(n,face))));vec3 v=normalize(-vP);
 vec3 axis=normalize(vec3(.735,-.668,.06));vec3 r=vO-vec3(.004,.468,-.058);float along=dot(r,axis);vec3 c=r-axis*along;float turn=atan(dot(c,vec3(.06,0.,-.735)),dot(c,vec3(.67,.735,0.)));
 // Fibres run around the heart in a spiral.
 float strand=noise(vec3(cos(turn)*3.+along*20.,sin(turn)*3.,along*300.+turn*22.));float strand2=noise(vec3(turn*4.,along*760.+turn*60.,2.));
 float blot=fbm(vO*62.);
 vec3 flesh=mix(vec3(.075,.03,.045),vec3(.26,.012,.016),life);flesh*=.62+.42*strand+.2*strand2;flesh=mix(flesh,flesh*vec3(1.5,1.05,.9)+vec3(.035,.018,.008),smoothstep(.42,.72,blot)*.6);flesh*=.45+.55*smoothstep(.2,.55,fbm(vO*26.+4.));
 vec3 skin=flesh;float wet=1.,glow=.55;
 if(kind>4.5){skin=mix(vec3(.08,.03,.05),vec3(.24,.02,.03),life)*(.75+.5*blot);}
 else if(kind>3.5){skin=mix(vec3(.05,.03,.09),vec3(.11,.035,.13),life);glow=.12;}
 else if(kind>2.5){skin=mix(vec3(.13,.05,.045),vec3(.62,.12,.045),life);glow=1.;}
 else if(kind>1.5){skin=mix(vec3(.05,.035,.07),vec3(.1,.032,.075),life)*(.8+.4*blot);glow=.22;}
 else if(kind>.5){skin=mix(vec3(.16,.09,.085),vec3(.42,.11,.075),life)*(.8+.4*blot);glow=.75;}
 vec3 bump=vec3(strand-.5,strand2-.5,blot-.5)*(kind<.5?.3:.16);n=normalize(n+bump*.55);
 vec3 key=normalize(vec3(-.55,.72,.55)),rim=normalize(vec3(.85,.25,-.55)),under=normalize(vec3(-.2,-.9,.3));
 float ndv=max(dot(n,v),0.);float wrap=max((dot(n,key)+.35)/1.35,0.);
 vec3 light=vec3(1.7,1.32,1.08)*pow(wrap,1.35)+vec3(.55,.14,.1)*max(dot(n,under)*.5+.5,0.)*.5+vec3(.16,.2,.34)*max(dot(n,rim),0.)*1.6;
 vec3 o=skin*light;
 vec3 h=normalize(key+v);float nh=max(dot(n,h),0.);o+=vec3(1.,.86,.78)*(pow(nh,110.)*1.1+pow(nh,16.)*.05)*wet;
 h=normalize(rim+v);o+=vec3(.55,.65,1.)*pow(max(dot(n,h),0.),38.)*.45;
 // Light in the blood shines through where the wall is thin, most of all at the edge.
 float thin=pow(1.-ndv,1.7);o+=vec3(1.35,.13,.045)*fill*glow*(.07+.8*thin)*(1.-.35*squeeze)*(.6+.5*strand);
 o+=vec3(1.,.38,.12)*warm*glow*(.12+thin*.5);
 o*=mix(1.,.6+.4*smoothstep(-.23,.0,vP.z+.5),near*0.);
 // What leads away from the heart fades into the dark.
 float away=length((vO-vec3(.035,.45,-.05))*vec3(1.,1.,.8));o*=kind>.5&&kind<2.5?smoothstep(.125,.07,away)*near+(1.-near)*smoothstep(.16,.08,away):1.;
 gl_FragColor=vec4(o,1.);}`,
  }));
  muscle.frustumCulled = false;
  group.add(muscle);

  const PULSE = `uniform float pulses[5],force[5],reach,near;
float alive(float d){return smoothstep(reach+.02,reach-.3,d);}
float beat(float d){float b=0.;for(int i=0;i<5;i++){if(pulses[i]<0.)continue;float x=(d-pulses[i]);b+=force[i]*(x>0.?exp(-x*x/.0011):exp(-x*x/.03));}return b;}`;

  // The vessels: a thin quad for each piece, that turns to the eye
  const places = metres(tree.place);
  const count = tree.from.length - 1;
  const [a, b, form] = [new Float32Array(count * 3), new Float32Array(count * 3), new Float32Array(count * 4)];
  // The wide ones first, so a slow phone can leave out the finest.
  const order = Uint32Array.from({ length: count }, (_, i) => i + 1).sort((x, y) => tree.wide[y] - tree.wide[x]);
  for (let k = 0; k < count; k++) {
    const i = order[k];
    const from = tree.from[i];
    for (let j = 0; j < 3; j++) {
      a[k * 3 + j] = places[from * 3 + j];
      b[k * 3 + j] = places[i * 3 + j];
    }
    form.set([(tree.far[from] / 65535) * 1.8, (tree.far[i] / 65535) * 1.8, Math.min(2 ** (tree.wide[from] / 18), 1.6 * 2 ** (tree.wide[i] / 18)), 2 ** (tree.wide[i] / 18)], k * 4);
  }
  const t = new THREE.InstancedBufferGeometry();
  t.setAttribute("position", new THREE.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 0, 1, 0, 0, 1, 0, 1, -1, 0, 1, 1, 0], 3));
  t.setAttribute("a", new THREE.InstancedBufferAttribute(a, 3));
  t.setAttribute("b", new THREE.InstancedBufferAttribute(b, 3));
  t.setAttribute("form", new THREE.InstancedBufferAttribute(form, 4));
  t.instanceCount = count;
  const add = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
  const vessels = new THREE.Mesh(t, new THREE.ShaderMaterial({
    uniforms: shared,
    ...add,
    side: THREE.DoubleSide,
    vertexShader: `attribute vec3 a,b;attribute vec4 form;uniform vec2 size;uniform float life,hush;varying vec3 hue;varying vec2 side;${PULSE}
void main(){vec4 p=modelViewMatrix*vec4(a,1.),q=modelViewMatrix*vec4(b,1.);float t=position.x;vec4 v=mix(p,q,t);
 float d=mix(form.x,form.y,t),flow=mix(form.z,form.w,t);
 vec4 cp=projectionMatrix*p,cq=projectionMatrix*q;vec2 way=(cq.xy/cq.w-cp.xy/cp.w)*size;way=normalize(way+1e-5);
 vec4 c=projectionMatrix*v;float real=.00026*pow(flow,.42);float px=real*projectionMatrix[1][1]/c.w*size.y;float shown=max(px,1.15);
 c.xy+=vec2(-way.y,way.x)*position.y*shown/size*c.w;side=vec2(position.y,1.)*shown;
 float on=alive(d),wave=beat(d);
 float thick=clamp(log2(flow)/11.,0.,1.);
 vec3 far=mix(vec3(.62,.035,.022),vec3(1.,.15,.045),thick),hot=mix(vec3(1.,.25,.06),vec3(1.,.66,.28),thick);
 vec3 cold=vec3(.018,.026,.06);
 float dimmer=min(px/1.15,1.);
 hue=(cold*(.55+thick)*(1.-.92*on)+far*on*(.2+.42*thick)+hot*wave*on*(.6+.9*thick))*(.35+.65*dimmer);
 // Close to the heart they would hide it.
 float room=length((a-vec3(.036,.444,-.05))*vec3(1.,1.,.7));hue*=mix(1.,smoothstep(.075,.2,room)*.4,near);hue*=1.-hush*(.72+.2*thick);
 gl_Position=c;if(p.z>-.02||q.z>-.02)gl_Position=vec4(9e9);}`,
    fragmentShader: "varying vec3 hue;varying vec2 side;void main(){float s=side.x/side.y;gl_FragColor=vec4(hue*(1.-s*s*.85),1.);}",
  }));
  vessels.frustumCulled = false;
  group.add(vessels);

  // The skin, only where it turns away from the eye
  const s = new THREE.BufferGeometry();
  s.setAttribute("position", new THREE.BufferAttribute(metres(skin.place), 3));
  s.setAttribute("normal", new THREE.BufferAttribute(skin.normal, 4, true));
  s.setAttribute("far", new THREE.BufferAttribute(Float32Array.from(skin.far, (x) => (x / 65535) * 1.8), 1));
  const dust = new THREE.Points(s, new THREE.ShaderMaterial({
    uniforms: shared,
    ...add,
    vertexShader: `attribute float far;uniform float pixel,time;varying vec3 hue;${PULSE}
void main(){vec4 v=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal.xyz);vec3 e=normalize(-v.xyz);float f=dot(n,e);
 float edge=f>-.05?pow(1.-abs(f),2.2):0.;float face=smoothstep(.655,.7,position.y);
 float lit=max(dot(n,normalize(vec3(-.5,.6,.5))),0.);
 float on=alive(far);float w=beat(far);
 float k=edge*(.5+.4*face)+face*pow(lit,2.)*.34*step(0.,f)+.012;
 hue=mix(vec3(.05,.07,.13)*.8,vec3(1.,.42,.26),on)*k*(.75+.9*w*on)*(1.-near);
 gl_Position=projectionMatrix*v;gl_PointSize=clamp(pixel*.0024/-v.z,1.,6.);}`,
    fragmentShader: "varying vec3 hue;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;gl_FragColor=vec4(hue*(1.-r),1.);}",
  }));
  dust.frustumCulled = false;
  group.add(dust);

  // The other one. Fourteen weeks, eight centimetres, curled up.
  const small = new THREE.Group();
  small.position.copy(WOMB);
  small.rotation.set(0.1, -0.5, 0.5);
  group.add(small);
  const balls = [];
  /** A limb, or a back: balls along a line, with the thickness going from one to the next. */
  const limb = (...points) => {
    for (let i = 1; i < points.length; i++) for (let k = i === 1 ? 0 : 1; k <= 6; k++) balls.push(points[i].map((to, j) => points[i - 1][j] + ((to - points[i - 1][j]) * k) / 6));
  };
  balls.push([0.0015, 0.0228, 0, 0.0134], [0.0058, 0.0252, 0, 0.0106], [0.0088, 0.0178, 0, 0.0074], [0.0163, 0.0186, 0, 0.0015], [0.0095, 0.0118, 0, 0.0043]);
  limb([0.0005, 0.0115, 0, 0.0056], [-0.004, 0.005, 0, 0.0074], [-0.0068, -0.005, 0, 0.0092], [-0.0062, -0.014, 0, 0.0092], [-0.002, -0.0222, 0, 0.0082], [0.0035, -0.026, 0, 0.0064]);
  balls.push([0.0006, -0.0075, 0, 0.0092]);
  for (const side of [-1, 1]) {
    limb([-0.0015, 0.0025, side * 0.0072, 0.0032], [0.0085, -0.0045, side * 0.0094, 0.0024], [0.0148, 0.0068, side * 0.0042, 0.0016]);
    limb([0.002, -0.0235, side * 0.005, 0.0048], [0.016, -0.0142, side * 0.0068, 0.0033], [0.0098, -0.0278, side * 0.0032, 0.0021], [0.0152, -0.0297, side * 0.0028, 0.0015]);
  }
  const [spot, away] = [[], []];
  const one = new THREE.Vector3();
  let seed = 3;
  const chance = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const total = balls.reduce((sum, [, , , r]) => sum + r * r, 0);
  for (const [x, y, z, r] of balls) {
    for (let i = 0; i < (r * r * 16000) / total; i++) {
      const [h, w] = [chance() * 2 - 1, chance() * 6.283];
      one.set(Math.sqrt(1 - h * h) * Math.cos(w), h, Math.sqrt(1 - h * h) * Math.sin(w));
      const [px, py, pz] = [x + one.x * r, y + one.y * r, z + one.z * r];
      if (balls.some(([u, v, m, q]) => (px - u) ** 2 + (py - v) ** 2 + (pz - m) ** 2 < q * q * 0.985)) continue;
      spot.push(px, py, pz);
      away.push(one.x, one.y, one.z);
    }
  }
  const c = new THREE.BufferGeometry();
  c.setAttribute("position", new THREE.Float32BufferAttribute(spot, 3));
  c.setAttribute("normal", new THREE.Float32BufferAttribute(away, 3));
  const second = { value: 0 };
  const tick = { value: 0 };
  const child = new THREE.Points(c, new THREE.ShaderMaterial({
    uniforms: { ...shared, second, tick },
    ...add,
    vertexShader: `uniform float pixel,second,tick;varying vec3 hue;void main(){vec4 v=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal),e=normalize(-v.xyz);float f=dot(n,e);
 float k=f>-.1?.1+pow(1.-abs(f),1.8):.0;k+=.35*pow(max(dot(n,normalize(vec3(-.4,.7,.5))),0.),2.);float d=length(position-vec3(.002,.004,0.));
 hue=(vec3(1.,.5,.27)*k*.85+vec3(1.,.5,.24)*exp(-d*d/.00016)*(.25+1.6*tick))*second;gl_Position=projectionMatrix*v;gl_PointSize=clamp(pixel*.0007/-v.z,1.,6.);}`,
    fragmentShader: "varying vec3 hue;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;gl_FragColor=vec4(hue*(1.-r),1.);}",
  }));
  child.frustumCulled = false;
  small.add(child);
  // Its heart, a point of light that can be seen from far away
  const point = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute([0.002, 0.004, 0.004], 3)), new THREE.ShaderMaterial({
    uniforms: { ...shared, second, tick },
    ...add,
    depthTest: false,
    vertexShader: "uniform float pixel,tick;void main(){vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp(pixel*(.012+.022*tick)/-v.z,10.,190.);}",
    fragmentShader: "uniform float second,tick;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;gl_FragColor=vec4((vec3(1.,.36,.14)*exp(-r*5.)*.55+vec3(1.,.8,.6)*exp(-r*60.))*(.3+tick)*second,1.);}",
  }));
  point.frustumCulled = false;
  small.add(point);
  return { group, uniforms: shared, vessels, second, tick };
}
