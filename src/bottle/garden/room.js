// The window sill, the light that comes over it, and the bottle itself.
import * as THREE from "three";
import { chance, CORK, groundAt, mix, OUTSIDE, TAU, wallAt } from "./shape.js";

export const NOISE = `
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*noise(p);p=p*2.03+17.;a*=.5;}return s;}`;

/** What lies behind the window, out of focus: once as morning and once as night. */
const BEHIND = `${NOISE}
uniform float night;varying vec2 vUv;
float disc(vec2 p,vec2 c,float r){float d=length(p-c);return smoothstep(r,r*.82,d)*(.72+.38*smoothstep(r*.55,r*.95,d));}
void main(){vec2 p=vUv*vec2(3.2,2.);
vec3 high=mix(mix(vec3(.3,.33,.1),vec3(.1,.27,.24),smoothstep(.9,3.,p.x)),vec3(.016,.042,.1),night),low=mix(vec3(.022,.05,.012),vec3(.005,.014,.024),night);
vec3 c=mix(low,high,smoothstep(.25,1.65,p.y+.25*fbm(p*1.6)-.3*(1.-smoothstep(0.,1.6,p.x))+.12));
c+=mix(vec3(2.5,1.7,.6),vec3(.06,.13,.26),night)*exp(-length(p-vec2(.95,1.62))*2.1);
for(int i=0;i<64;i++){float f=float(i);vec2 at=vec2(hash(vec2(f,1.)),hash(vec2(f,2.)))*vec2(3.4,1.7)-vec2(.1,0.);float r=.07+.13*hash(vec2(f,3.)),t=hash(vec2(f,4.));
vec3 day=mix(vec3(.05,.12,.02),vec3(1.25,1.12,.36),pow(t,4.)*(.3+at.y*.6));
vec3 dark=t>.86?vec3(.55,.32,.1):vec3(.012,.03,.045);
c=mix(c,mix(day,dark,night),disc(p,at,r)*(.24+.42*t));}
gl_FragColor=vec4(c,1.);}`;

/** Wood, paper and soil painted once. */
function painted(width, height, paint) {
  const canvas = Object.assign(document.createElement("canvas"), { width, height });
  paint(canvas.getContext("2d"), width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

export function room(scene, renderer) {
  const full = new THREE.PlaneGeometry(2, 2);
  const bake = (night) => {
    const target = new THREE.WebGLRenderTarget(512, 320, { type: THREE.HalfFloatType });
    const mesh = new THREE.Mesh(full, new THREE.ShaderMaterial({ uniforms: { night: { value: night } }, vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: BEHIND }));
    renderer.setRenderTarget(target);
    renderer.render(mesh, new THREE.OrthographicCamera());
    renderer.setRenderTarget(null);
    return target.texture;
  };
  const behind = {
    uniforms: { day: { value: bake(0) }, dark: { value: bake(1) }, night: { value: 0 }, slide: { value: 0 } },
    vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    // The frame of the window is as soft as the garden behind it.
    fragmentShader: `uniform sampler2D day,dark;uniform float night,slide;varying vec2 vUv;
      float bar(float x,float at,float w){return smoothstep(w+.012,w-.012,abs(x-at));}
      void main(){vec3 c=mix(texture2D(day,vUv).rgb,texture2D(dark,vUv).rgb,night);
      float frame=max(max(bar(vUv.x,.27,.017),bar(vUv.x,.74,.017)),bar(vUv.y,.66,.02));
      vec3 wood=mix(vec3(.1,.08,.05),vec3(.008,.013,.024),night)*(.6+.9*vUv.y);
      gl_FragColor=vec4(mix(c,wood,frame*.985),1.);}`,
  };
  const garden = new THREE.Mesh(new THREE.PlaneGeometry(19, 12), new THREE.ShaderMaterial({ ...behind, depthWrite: false }));
  garden.position.set(0, 3.4, -6.5);
  scene.add(garden);

  const wood = painted(1024, 1024, (c, w, h) => {
    c.fillStyle = "#d9cdb4";
    c.fillRect(0, 0, w, h);
    const next = chance(5);
    for (let i = 0; i < 1500; i++) {
      const y = next() * h;
      c.strokeStyle = next() > 0.5 ? `rgba(120,92,58,${next() * 0.12})` : `rgba(255,248,230,${next() * 0.16})`;
      c.lineWidth = 0.5 + next() * 2.2;
      c.beginPath();
      const [a, b] = [next() * w, 90 + next() * 700];
      c.moveTo(a, y);
      c.bezierCurveTo(a + b * 0.3, y + next() * 7, a + b * 0.6, y - next() * 7, a + b, y + next() * 3);
      c.stroke();
    }
  });
  const sill = new THREE.Mesh(new THREE.BoxGeometry(16, 3, 4.6), new THREE.MeshStandardMaterial({ map: wood, color: 0xc9a27c, roughness: 0.4 }));
  wood.wrapS = wood.wrapT = THREE.RepeatWrapping;
  wood.repeat.set(3, 1);
  sill.position.set(0, -1.5, 0.2);
  sill.receiveShadow = true;
  scene.add(sill);

  const sun = new THREE.DirectionalLight(0xffffff, 1);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -2.6, right: 2.6, top: 2.8, bottom: -2.2, near: 1, far: 16 });
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.012;
  sun.shadow.radius = 3.5;
  scene.add(sun, sun.target);
  sun.target.position.set(0, 0.9, 0);
  const sky = new THREE.HemisphereLight(0xffffff, 0x776644, 1);
  scene.add(sky);
  // Light that comes back from the room, so the side towards us is not black.
  const back = new THREE.DirectionalLight(0xffffff, 1);
  back.position.set(2.5, 2.2, 5);
  scene.add(back);
  return { sun, sky, back, sill, behind: behind.uniforms };
}

/** Everything that turns together: the glass, the soil and the label. */
export function vessel(scene, sealed) {
  const turning = new THREE.Group();
  scene.add(turning);
  const next = chance(11);

  // The soil, with its layers against the glass.
  const layers = painted(1024, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    for (const [at, colour] of [[0, "#4a3524"], [0.3, "#38281b"], [0.6, "#2c1f15"], [0.64, "#23211f"], [0.72, "#23211f"], [0.75, "#8a7a62"], [1, "#6e604c"]]) g.addColorStop(at, colour);
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 6500; i++) {
      const y = next() * h * 0.74;
      c.fillStyle = next() > 0.7 ? `rgba(196,160,112,${next() * 0.45})` : `rgba(10,6,3,${next() * 0.6})`;
      c.beginPath();
      c.ellipse(next() * w, y, 0.6 + next() * 3, 0.5 + next() * 1.7, next() * 3, 0, TAU);
      c.fill();
    }
  });
  layers.wrapS = THREE.RepeatWrapping;
  layers.repeat.set(3, 1);
  const side = [];
  for (let i = 0; i <= 8; i++) {
    const y = mix(0.05, 0.5, i / 8);
    side.push(new THREE.Vector2(wallAt(y) - 0.012, y));
  }
  const around = 120;
  const skirt = new THREE.LatheGeometry(side, around);
  const at = skirt.attributes.position;
  // Its upper edge follows the hills.
  for (let i = 0; i < at.count; i++) {
    const t = (i % 9) / 8;
    at.setY(i, mix(0.05, groundAt(at.getX(i), at.getZ(i)), t));
  }
  skirt.computeVertexNormals();
  turning.add(shadowed(new THREE.Mesh(skirt, new THREE.MeshStandardMaterial({ map: layers, color: new THREE.Color(2.4, 2.2, 2), roughness: 0.95 }))));

  const top = new THREE.CircleGeometry(1, 90, 0, TAU);
  const rings = new THREE.RingGeometry(0.0001, wallAt(0.55) - 0.01, 90, 26).rotateX(-Math.PI / 2);
  top.dispose();
  const ground = rings.attributes.position;
  const tone = [];
  for (let i = 0; i < ground.count; i++) {
    const [x, z] = [ground.getX(i), ground.getZ(i)];
    ground.setY(i, groundAt(x, z) + (next() - 0.5) * 0.02);
    const shade = 0.7 + next() * 0.55;
    tone.push(0.115 * shade, 0.075 * shade, 0.045 * shade);
  }
  rings.setAttribute("color", new THREE.Float32BufferAttribute(tone, 3));
  rings.computeVertexNormals();
  turning.add(shadowed(new THREE.Mesh(rings, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }))));

  const stones = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), new THREE.MeshStandardMaterial({ roughness: 0.55 }), 520);
  const m = new THREE.Matrix4();
  const turn = new THREE.Quaternion();
  const colour = new THREE.Color();
  for (let i = 0; i < stones.count; i++) {
    const low = i < 480;
    const y = low ? 0.05 + next() * 0.09 : 0;
    const a = next() * TAU;
    const r = low ? wallAt(y) - 0.045 : 0.25 + next() * 0.6;
    const s = low ? 0.03 + next() * 0.022 : 0.035 + next() * 0.09;
    const where = new THREE.Vector3(Math.cos(a) * r, low ? y : groundAt(Math.cos(a) * r, Math.sin(a) * r) + s * 0.15, Math.sin(a) * r);
    turn.setFromEuler(new THREE.Euler(next() * 6, next() * 6, next() * 6));
    stones.setMatrixAt(i, m.compose(where, turn, new THREE.Vector3(s * (1 + next() * 0.5), s * 0.8, s)));
    const light = 0.25 + next() * 0.5;
    stones.setColorAt(i, colour.setRGB(light, light * (0.88 + next() * 0.08), light * (0.7 + next() * 0.2)));
  }
  turning.add(shadowed(stones));

  // The cork
  const bark = painted(512, 128, (c, w, h) => {
    c.fillStyle = "#b98a56";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      c.fillStyle = next() > 0.45 ? `rgba(84,50,24,${next() * 0.55})` : `rgba(235,196,140,${next() * 0.4})`;
      c.beginPath();
      c.ellipse(next() * w, next() * h, 1 + next() * 7, 0.7 + next() * 2.4, next() * 0.5, 0, TAU);
      c.fill();
    }
  });
  const cork = new THREE.Mesh(new THREE.CylinderGeometry(0.315, 0.262, 0.44, 48), new THREE.MeshStandardMaterial({ map: bark, roughness: 0.9 }));
  cork.position.y = CORK + 0.14;
  turning.add(shadowed(cork));

  // A paper tag with the day on which it was closed.
  const tag = new THREE.Group();
  const paper = painted(512, 300, (c, w, h) => {
    c.fillStyle = "#f1e6cb";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 700; i++) {
      c.fillStyle = `rgba(140,105,60,${next() * 0.09})`;
      c.fillRect(next() * w, next() * h, 1 + next() * 14, 1);
    }
    c.fillStyle = "#4a3826";
    c.textAlign = "center";
    c.font = "italic 50px Fraunces, serif";
    c.fillText(sealed.word, w / 2 + 14, 122);
    c.font = "italic 74px Fraunces, serif";
    c.fillText(sealed.date, w / 2 + 14, 208);
    c.beginPath();
    c.fillStyle = "#2b2015";
    c.arc(38, h / 2, 13, 0, TAU);
    c.fill();
  });
  const outline = new THREE.Shape([[-0.32, -0.12], [-0.25, -0.185], [0.32, -0.185], [0.32, 0.185], [-0.25, 0.185], [-0.32, 0.12]].map(([x, y]) => new THREE.Vector2(x, y)));
  const card = new THREE.ShapeGeometry(outline);
  const uv = card.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (card.attributes.position.getX(i) + 0.32) / 0.64, (card.attributes.position.getY(i) + 0.185) / 0.37);
  const face = shadowed(new THREE.Mesh(card, new THREE.MeshStandardMaterial({ map: paper, roughness: 0.9 })));
  const reverse = new THREE.Mesh(card, new THREE.MeshStandardMaterial({ color: 0xd9c9a4, roughness: 1, side: THREE.BackSide }));
  face.add(reverse);
  face.position.set(0.32, 0, 0);
  tag.add(face);
  const string = new THREE.MeshStandardMaterial({ color: 0xcdb58a, roughness: 1 });
  const loop = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.335, 0.009, 6, 60).rotateX(Math.PI / 2), string));
  loop.position.y = 2.33;
  turning.add(loop);
  const hang = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0.03, 0, 0], [-0.02, 0.09, -0.12], [-0.06, 0.2, -0.41]].map((p) => new THREE.Vector3(...p))), 12, 0.0075, 5), string);
  tag.add(hang);
  tag.position.set(0.1, 2.14, 0.74);
  tag.rotation.set(-0.42, 0.1, -0.34);
  turning.add(tag);
  return { turning, tag };
}

const shadowed = (mesh) => {
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
};

/** The glass bends what is behind it, holds the mist, and lets drops run. */
export function glass(scene) {
  const g = new THREE.LatheGeometry(OUTSIDE.map(([x, y]) => new THREE.Vector2(x, y)), 128);
  const uniforms = {
    seen: { value: null },
    size: { value: new THREE.Vector2() },
    night: { value: 0 },
    fog: { value: 1 },
    time: { value: 0 },
    sun: { value: new THREE.Vector3() },
    turn: { value: 0 },
    drips: { value: Array.from({ length: 8 }, () => new THREE.Vector4(0, -9, -9, 0)) },
  };
  const vertexShader = `varying vec3 vN,vP,vW,vL;void main(){vL=position;vN=normalize(normalMatrix*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vec4 p=viewMatrix*w;vP=p.xyz;gl_Position=projectionMatrix*p;}`;
  const front = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader: `${NOISE}
uniform sampler2D seen;uniform vec2 size;uniform float night,fog,time,turn;uniform vec4 drips[8];uniform vec3 sun;varying vec3 vN,vP,vW,vL;
// Drops of all sizes that sit on the inside. xy is how they bend the light, z how much of one is here.
vec3 beads(vec2 p,float often){vec2 i=floor(p),f=fract(p)-.5;float r=hash(i+3.7);if(r>often)return vec3(0.);
 vec2 c=(vec2(hash(i),hash(i+9.1))-.5)*.5;float s=.1+.3*hash(i+5.5);vec2 d=(f-c)/s;d.y*=.86;float l=length(d);return vec3(d,1.)*smoothstep(1.,.86,l);}
vec3 window(vec3 r){ // What the glass mirrors: the panes of the window, and the room.
 vec2 p=vec2(atan(r.x,-r.z),r.y);
 vec2 q=(p-vec2(-1.25,.42))/vec2(.5,.52);float pane=smoothstep(1.,.93,abs(q.x))*smoothstep(1.,.93,abs(q.y))*smoothstep(.02,.07,abs(q.x))*smoothstep(.02,.07,abs(q.y-.15));
 vec2 o=(p-vec2(2.05,.3))/vec2(.2,.6);float far=smoothstep(1.,.7,abs(o.x))*smoothstep(1.,.8,abs(o.y));
 return mix(vec3(1.5,1.42,1.2),vec3(.1,.17,.3),night)*pane+mix(vec3(.5,.52,.42),vec3(.025,.045,.08),night)*far+mix(vec3(.2,.22,.15),vec3(.008,.014,.025),night)*(.5+.5*r.y);}
void main(){
 vec3 n=normalize(vN),v=normalize(-vP);float ndv=max(dot(n,v),0.);float rim=pow(1.-ndv,2.6);
 float a=atan(vL.z,vL.x);vec2 at=vec2(a*(.55+.45*length(vL.xz)),vL.y);
 float high=smoothstep(1.45,2.4,vL.y+.35*fbm(at*vec2(3.,2.)+3.));
 float mist=fog*high*(1.-smoothstep(2.4,2.6,vL.y));
 vec3 b=beads(at*vec2(30.,26.),.3*mist+.02)*.8;vec3 b2=beads(at*vec2(13.,11.)+4.,.26*mist);if(b2.z>b.z)b=b2;vec3 b3=beads(at*vec2(64.,60.)+9.,.5*mist);if(b3.z>b.z)b=b3*.45;
 float wiped=0.;
 for(int i=0;i<8;i++){vec4 d=drips[i];if(d.w<=0.)continue;float da=mod(a-d.x+3.14159,6.28318)-3.14159;float x=da*length(vL.xz)+.012*sin(vL.y*21.+float(i))+.006*sin(vL.y*47.);
  float along=step(d.y,vL.y)*step(vL.y,d.z);float t=smoothstep(.03,.018,abs(x))*along*d.w;wiped=max(wiped,t);
  vec2 h=vec2(x,(vL.y-d.y)*.72)/.034;float l=length(h);if(l<1.&&d.y>.5){b=vec3(h,1.)*smoothstep(1.,.8,l);}
  else{vec3 left=beads(vec2(x*42.,vL.y*30.+float(i)*7.),.7*along);if(left.z>0.&&abs(x)<.013)b=left;}}
 mist*=1.-wiped*.9;
 vec2 uv=gl_FragCoord.xy/size;
 vec2 bend=-n.xy*(rim*.085+pow(1.-ndv,6.)*.12)*vec2(size.y/size.x,1.);
 bend-=b.xy*b.z*.035*vec2(size.y/size.x,1.);
 uv=clamp(uv+bend,.002,.998);
 vec3 c=texture2D(seen,uv).rgb;
 float blur=mist*.007;if(blur>.0008){vec3 s=vec3(0.);for(int i=0;i<8;i++){float w=float(i)*.785+hash(gl_FragCoord.xy)*.8;s+=texture2D(seen,clamp(uv+vec2(cos(w)*size.y/size.x,sin(w))*blur*(.5+.5*mod(float(i),2.)),.002,.998)).rgb;}c=mix(c,s/8.,.85*(1.-b.z));}
 vec3 tint=mix(vec3(1.),mix(vec3(.62,.86,.7),vec3(.5,.75,.72),night),clamp(rim*1.1+.05,0.,.85));c*=tint;
 vec3 haze=mix(vec3(.5,.56,.36),vec3(.02,.04,.06),night);c=mix(c,haze,mist*.22*(1.-b.z));
 vec3 r=reflect(-v,n);float f=.045+.8*pow(1.-ndv,4.5);
 c+=window((vec4(r,0.)*viewMatrix).xyz)*f*1.6;
 c+=mix(vec3(1.),vec3(.07,.13,.2),night)*b.z*(smoothstep(.4,.0,length(b.xy-vec2(-.35,.45)))*.7-.1*smoothstep(.2,1.,-b.y));
 // The thick edge of the foot and the lip catch the light.
 c+=mix(vec3(.6,.75,.6),vec3(.03,.08,.1),night)*pow(1.-ndv,7.)*.8;
 gl_FragColor=vec4(c,1.);}`,
  }));
  front.renderOrder = 10;
  // The far side of the glass, seen through everything.
  const far = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms,
    vertexShader,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fragmentShader: `uniform float night;varying vec3 vN,vP,vL;void main(){float f=pow(1.-abs(dot(normalize(vN),normalize(vP))),3.);gl_FragColor=vec4(mix(vec3(.6,.7,.5),vec3(.03,.06,.09),night)*f*.35,1.);}`,
  }));
  scene.add(far);
  return { front, uniforms };
}

/** Light that the bottle gathers on the sill, and its shadow with a soft edge. */
export function caustic(scene) {
  const uniforms = { night: { value: 0 }, time: { value: 0 }, sun: { value: new THREE.Vector3() } };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(7, 4.6).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: "varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    premultipliedAlpha: true,
    fragmentShader: `${NOISE}uniform float night,time;uniform vec3 sun;varying vec3 vW;void main(){
      vec2 away=-sun.xz/max(sun.y,.12);float l=length(away);vec2 d=away/l;float s=dot(vW.xz,d),t=dot(vW.xz,vec2(-d.y,d.x));
      float r=length(vW.xz);
      float under=exp(-max(r-.86,0.)*7.)*.62;
      float w=.98*(1.-.5*smoothstep(1.7*l,2.6*l,s));
      float body=smoothstep(w+.05,w-.1,abs(t))*smoothstep(-.1,.4,s)*(1.-smoothstep(2.1*l,2.9*l,s));
      float ring=exp(-pow((abs(t)-w*.93)/.03,2.))*smoothstep(.2,1.,s)*(1.-smoothstep(1.9*l,2.7*l,s));
      float web=smoothstep(.45,1.,1.-abs(fbm(vec2(s*1.3,t*2.3)+time*.015)*2.-.95));
      float core=exp(-t*t*7.)*smoothstep(.75,1.4,s)*(1.-smoothstep(1.4*l,2.5*l,s));
      vec3 warm=mix(vec3(1.2,.98,.5),vec3(.05,.1,.16),night);
      vec3 light=warm*(ring*.3+web*body*.16+core*.4);
      gl_FragColor=vec4(light,clamp(under+body*.12*(1.-night*.4),0.,.85));}`,
  }));
  mesh.position.y = 0.004;
  mesh.renderOrder = 1;
  scene.add(mesh);
  return uniforms;
}

/** A small snail that comes when nobody has looked for a while. */
export function snail(parent) {
  const group = new THREE.Group();
  const shell = [];
  for (let i = 0; i <= 70; i++) {
    const t = i / 70;
    const a = t * TAU * 2.6;
    const r = 0.1 * t ** 1.5;
    shell.push([Math.cos(a) * r, Math.sin(a) * r, 0.05 * (1 - t), 0.008 + 0.042 * t ** 1.4]);
  }
  const position = [];
  const colour = [];
  const index = [];
  shell.forEach(([x, y, z, thick], i) => {
    const a = Math.atan2(y, x);
    for (let k = 0; k <= 10; k++) {
      const w = (k / 10) * TAU;
      position.push(x + Math.cos(a) * Math.cos(w) * thick, y + Math.sin(a) * Math.cos(w) * thick, z + Math.sin(w) * thick);
      const band = 0.6 + 0.4 * Math.sin(k * 1.9) * Math.cos(i * 0.9);
      colour.push(0.66 * band, 0.36 * band, 0.14 * band);
      if (i && k < 10) index.push((i - 1) * 11 + k, i * 11 + k, i * 11 + k + 1, (i - 1) * 11 + k, i * 11 + k + 1, (i - 1) * 11 + k + 1);
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(colour, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  const house = shadowed(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, side: THREE.DoubleSide })));
  house.position.set(0, 0.11, 0);
  group.add(house);
  const skin = new THREE.MeshStandardMaterial({ color: 0xb99a70, roughness: 0.45 });
  const body = shadowed(new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.24, 6, 12).rotateZ(Math.PI / 2).scale(1, 0.62, 1), skin));
  body.position.set(0.03, 0.016, 0);
  group.add(body);
  const neck = new THREE.Mesh(new THREE.SphereGeometry(0.031, 12, 10), skin);
  neck.position.set(0.17, 0.034, 0);
  group.add(neck);
  const horns = [-1, 1].map((side) => {
    const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.006, 0.075, 6).translate(0, 0.037, 0), skin);
    horn.position.set(0.185, 0.05, side * 0.014);
    horn.rotation.set(side * 0.35, 0, -0.5);
    group.add(horn);
    return horn;
  });
  group.scale.setScalar(0.85);
  parent.add(group);
  return { group, horns };
}
