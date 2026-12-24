// The street: two rows of houses that stand 292 degrees from north, down to the sea. Everything in it is built here
// from a few shapes, cut like card and painted like a poster.
import * as THREE from "three";

export const WAY = 292; // the direction one looks down the street
export const HALF = 6.4; // from the middle of the street to the houses
export const END = -84;
const TAU = Math.PI * 2;

export function chance(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const uniforms = {
  night: { value: 0 },
  snow: { value: 0 },
  wet: { value: 0 },
  toSun: { value: new THREE.Vector3(0, 1, 0) },
  shine: { value: new THREE.Color() },
  bounce: { value: new THREE.Color() },
  leaves: { value: 1 },
  moment: { value: 0 },
  clock: { value: 0 },
};

const NOISE = `float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}`;

/** One kind of paint for all. `kind`: 0 wall, 1 window, 2 lamp, 3 stone of the road, 4 leaves, 5 cloth and people. */
export function paint(options = {}) {
  const material = new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.FrontSide, ...options });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nattribute vec2 kind;varying vec3 vW,vM;varying vec2 vKind;")
      .replace("#include <fog_vertex>", "vec4 ww=vec4(transformed,1.);vec3 nn=objectNormal;\n#ifdef USE_INSTANCING\nww=instanceMatrix*ww;mat3 own=mat3(instanceMatrix);nn/=vec3(dot(own[0],own[0]),dot(own[1],own[1]),dot(own[2],own[2]));nn=own*nn;\n#endif\nww=modelMatrix*ww;vW=ww.xyz;vM=normalize(mat3(modelMatrix)*nn);vKind=kind;\n#include <fog_vertex>");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\nuniform float night,snow,leaves,clock,moment;uniform vec3 toSun,shine,bounce;varying vec3 vW,vM;varying vec2 vKind;${NOISE}`)
      .replace("#include <color_fragment>", `#include <color_fragment>
      vec3 M=normalize(vM);vec2 wall=abs(M.y)>.7?vW.xz:vec2(vW.x+vW.z,vW.y);float k=floor(vKind.x+.5);
      float dab=noise(wall*vec2(1.1,1.7))*.5+noise(wall*vec2(5.,3.6))*.3+noise(wall*19.)*.2;
      if(k<.5||k>4.5)diffuseColor.rgb*=.86+.28*dab;
      if(k>2.5&&k<3.5){vec2 s=vW.xz*vec2(2.1,3.1);s.x+=.5*mod(floor(s.y),2.);vec2 c=abs(fract(s)-.5);float edge=smoothstep(.5,.41,max(c.x,c.y));float near=smoothstep(-52.,-8.,vW.z);diffuseColor.rgb*=mix(1.,(.74+.26*edge)*(.84+.32*hash(floor(s))),near);}
      if(k>3.5&&k<4.5)diffuseColor.rgb*=.72+.5*noise(vW.zy*2.4+vKind.y*9.);
      float cover=smoothstep(.45,.8,M.y)*smoothstep(1.-snow*1.15,1.12-snow*.95,noise(vW.xz*.8)*.5+noise(vW.xz*3.1)*.32+.2);
      if(k<.5||k>2.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.95,1.),cover*(vW.y<.3&&abs(vW.x)<3.?.72:1.));`)
      .replace("#include <opaque_fragment>", `
      // The sky a wall can see gets smaller towards the ground, and what the sun hits throws its colour across.
      float open=mix(.68,1.,smoothstep(0.,13.,vW.y));open*=mix(.8,1.,smoothstep(.0,.7,vW.y));
      vec3 sunlight=reflectedLight.directDiffuse*smoothstep(.0,.09,dot(M,toSun)*(k>3.5?9.:1.)+(M.y>.7?.09:0.)),shade=reflectedLight.indirectDiffuse*open;
      float across=max(dot(M,vec3(vW.x>0.?-1.:1.,-.1,0.)),0.);shade+=diffuseColor.rgb*bounce*(across*.8+max(-M.y,0.)*.9+.12)*(1.-.4*smoothstep(4.,16.,vW.y));
      outgoingLight=sunlight+shade;
      vec3 eye=normalize(cameraPosition-vW);
      if(k>.5&&k<1.5){vec3 r=reflect(-eye,M);float f=.2+.8*pow(1.-max(dot(eye,M),0.),4.);
       vec3 pane=mix(vec3(.022,.03,.045),vec3(.012,.016,.035),night);
       vec3 mirrored=mix(vec3(.4,.55,.75)*(.35+.65*clamp(toSun.y*2.,.0,1.)),vec3(.02,.03,.07),night)*(.6+.4*r.y);
       float flash=pow(max(dot(r,toSun),0.),70.);
       float home=step(.38,fract(vKind.y*7.31))*smoothstep(.0,.3,night-fract(vKind.y*3.7)*.55);
       vec3 room=mix(vec3(1.5,.72,.24),vec3(1.5,1.02,.5),fract(vKind.y*13.))*(.45+.75*noise(vec2(vKind.y*90.,vW.y*1.6)));
       outgoingLight=pane+mirrored*f+shine*flash*.9+room*home*1.15+shine*.22*f*max(dot(M,toSun),0.);}
      if(k>1.5&&k<2.5)outgoingLight+=vec3(2.6,1.5,.6)*smoothstep(.35,.7,night);
      // Light through leaves and cloth
      if(k>3.5)outgoingLight+=diffuseColor.rgb*shine*max(dot(-M,toSun),0.)*.16;
      // The lamps make a pool around each foot.
      if(night>.3)for(int i=0;i<2;i++){float side=i==0?1.:-1.;vec2 to=vec2(vW.x-side*4.45,mod(vW.z+(i==0?11.:5.5),11.)-5.5);float h=4.1-vW.y;float d2=dot(to,to)+h*h;vec3 l=normalize(vec3(-to.x,h,-to.y));
       outgoingLight+=diffuseColor.rgb*vec3(1.,.55,.2)*smoothstep(.35,.75,night)*(max(dot(M,l),0.)+.08)*11./(d2+3.);}
      // On the evening the sun runs along everything: over the stones, along the walls, around everybody's shoulders.
      if(moment>.01){float along=max(dot(-eye,toSun),0.);float graze=pow(1.-abs(dot(eye,M)),3.);
       vec3 r=reflect(-eye,normalize(M+vec3(noise(vW.xz*5.)-.5,0.,noise(vW.zx*5.+9.)-.5)*.22));
       outgoingLight+=moment*shine*(diffuseColor.rgb*(.2*along*along+.04)*(k>.5&&k<1.5?.3:1.)+vec3(1.,.62,.36)*(pow(max(dot(r,toSun),0.),22.)*(M.y>.7&&vW.y<.3?.62:.1)+graze*pow(along,6.)*.16));}
      #include <opaque_fragment>`);
  };
  return material;
}

/** Collects many copies of one shape. */
class Pile {
  constructor(geometry, most) {
    this.geometry = geometry;
    this.kinds = new Float32Array(most * 2);
    this.mesh = new THREE.InstancedMesh(geometry, paint(), most);
    this.mesh.setColorAt(0, new THREE.Color());
    geometry.setAttribute("kind", new THREE.InstancedBufferAttribute(this.kinds, 2));
    this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    this.mesh.customDepthMaterial = undefined;
    this.count = 0;
  }
  add(x, y, z, w, h, d, colour, { kind = 0, turn = 0, tip = 0, roll = 0, random = 0 } = {}) {
    if (this.count >= this.mesh.instanceMatrix.count) return -1;
    dummy.position.set(x, y, z);
    dummy.rotation.set(tip, turn, roll, "YXZ");
    dummy.scale.set(w, h, d);
    dummy.updateMatrix();
    this.mesh.setMatrixAt(this.count, dummy.matrix);
    this.mesh.setColorAt(this.count, tone.set(colour));
    this.kinds.set([kind, random], this.count * 2);
    return this.count++;
  }
  done(scene) {
    this.mesh.count = this.count;
    scene.add(this.mesh);
  }
}
const dummy = new THREE.Object3D();
const tone = new THREE.Color();

const WALLS = ["#e9d7b0", "#dba56a", "#c9785a", "#e8c5a8", "#b9c7b4", "#d9d2c3", "#a9bccb", "#e6b64f", "#cf8f7e", "#efe4cf", "#8fa6a0"];
const ROOFS = ["#a34e36", "#8c4434", "#6f5a55", "#b0603f"];
const SHUTTERS = ["#3e6b62", "#2f4f6b", "#7c3f33", "#5c6b3a", "#e5dcc8", "#87563a"];
const CLOTHS = ["#d9412f", "#f2efe6", "#2f5f8f", "#e8b23a", "#d58ba0", "#f2efe6", "#5f8f7f"];

export function town(scene) {
  const next = chance(29);
  const pick = (list) => list[Math.floor(next() * list.length)];
  const box = new Pile(new THREE.BoxGeometry(1, 1, 1), 9500);
  const prism = new THREE.BufferGeometry();
  {
    const p = [[-0.5, 0, 0.5], [0.5, 0, 0.5], [0.5, 0, -0.5], [-0.5, 0, -0.5], [0, 1, 0.5], [0, 1, -0.5]];
    prism.setAttribute("position", new THREE.Float32BufferAttribute([[0, 1, 4], [2, 3, 5], [1, 2, 5], [1, 5, 4], [3, 0, 4], [3, 4, 5]].flat().flatMap((i) => p[i]), 3));
    prism.computeVertexNormals();
  }
  const roof = new Pile(prism, 260);
  const post = new Pile(new THREE.CylinderGeometry(0.5, 0.5, 1, 10), 900);
  const ball = new Pile(new THREE.IcosahedronGeometry(0.5, 0), 6000);
  const houses = [];

  for (const side of [-1, 1]) {
    let z = 33;
    let before = "";
    while (z > END) {
      const wide = 6.4 + next() * 3.6;
      // The houses on the left are lower, or the sun would never get down into the street.
      const floors = side < 0 ? 2 + Math.floor(next() * 1.75) : 3 + Math.floor(next() * 2.6);
      const low = 3.9;
      const each = 3.05 + next() * 0.3;
      const high = low + each * (floors - 1) + 0.5;
      const middle = z - wide / 2;
      const deep = 9;
      const face = side * HALF;
      const out = -side; // towards the street
      let wall = pick(WALLS);
      while (wall === before) wall = pick(WALLS);
      before = wall;
      const trim = next() > 0.4 ? "#f3ead8" : "#d8c9ad";
      const shutter = pick(SHUTTERS);
      houses.push({ side, from: z - wide, to: z, high });
      const at = (y, dz, reach) => [face + out * reach, y, middle + dz];
      box.add(face - out * (deep / 2), high / 2, middle, deep, high, wide - 0.02, wall);
      // Foot, bands between the floors, and the cornice that throws the long shadow
      box.add(...at(0.35, 0, 0.05), 0.12, 0.7, wide, "#8f8579");
      box.add(...at(low - 0.12, 0, 0.1), 0.26, 0.2, wide, trim);
      box.add(...at(high - 0.16, 0, 0.22), 0.62, 0.22, wide + 0.05, trim);
      box.add(...at(high - 0.38, 0, 0.13), 0.36, 0.2, wide, trim);
      const isFlat = next() > 0.62;
      if (isFlat) {
        box.add(face - out * 0.2, high + 0.35, middle, 0.3, 0.7, wide, wall);
        box.add(face - out * (deep / 2), high + 0.05, middle, deep, 0.12, wide, "#9d9286");
      } else {
        const tall = 2.1 + next() * 1.1;
        roof.add(face - out * (deep / 2 - 0.28), high - 0.06, middle, deep + 0.6, tall, wide, pick(ROOFS));
        const windows = Math.floor(wide / 3.4);
        for (let i = 0; i < windows; i++) {
          const dz = (i + 0.5) * (wide / windows) - wide / 2;
          box.add(face - out * 1.3, high + 0.85, middle + dz, 1.5, 1.25, 1.15, trim);
          box.add(face - out * 0.54, high + 0.85, middle + dz, 0.05, 0.85, 0.72, "#223", { kind: 1, random: next() });
          roof.add(face - out * 1.3, high + 1.45, middle + dz, 1.4, 0.5, 1.9, pick(ROOFS), { turn: Math.PI / 2 });
        }
      }
      for (let i = 0; i < 2; i++) if (next() > 0.35) {
        const [cx, cz] = [face - out * (2 + next() * 4.5), middle + (next() - 0.5) * wide * 0.7];
        box.add(cx, high + 1.6, cz, 0.7, 2.6, 0.55, "#a8705a");
        post.add(cx, high + 3.05, cz, 0.24, 0.4, 0.24, "#7a4636");
      }

      const bays = Math.max(2, Math.round(wide / 2.5));
      const step = wide / bays;
      const hasShutters = next() > 0.3;
      for (let floor = 1; floor < floors; floor++) {
        const y = low + (floor - 1) * each;
        const isBalcony = next() > 0.62;
        for (let bay = 0; bay < bays; bay++) {
          const dz = (bay + 0.5) * step - wide / 2;
          const tall = isBalcony ? 2.25 : 1.65;
          const base = isBalcony ? 0.12 : 0.72;
          const cy = y + base + tall / 2;
          box.add(...at(cy, dz, 0.03), 0.1, tall + 0.24, 1.26, trim);
          box.add(...at(cy, dz, 0.075), 0.03, tall, 0.98, "#1c2430", { kind: 1, random: next() });
          box.add(...at(cy, dz, 0.1), 0.04, tall, 0.055, trim);
          box.add(...at(cy + tall * 0.16, dz, 0.1), 0.04, 0.05, 0.98, trim);
          box.add(...at(cy - tall / 2 - 0.09, dz, 0.15), 0.32, 0.1, 1.42, trim);
          box.add(...at(cy + tall / 2 + 0.19, dz, 0.14), 0.3, 0.1, 1.4, trim);
          if (hasShutters) for (const s of [-1, 1]) {
            box.add(face + out * 0.13, cy, middle + dz + s * 0.78, 0.055, tall, 0.5, shutter, { turn: s * out * (0.06 + next() * 0.12) });
          }
          if (isBalcony) {
            box.add(...at(y + 0.02, dz, 0.48), 0.96, 0.12, 1.72, trim);
            box.add(...at(y + 1.0, dz, 0.92), 0.05, 0.05, 1.72, "#2b2f33");
            for (let i = 0; i <= 9; i++) box.add(...at(y + 0.52, dz - 0.82 + i * 0.182, 0.92), 0.025, 0.95, 0.025, "#2b2f33");
            for (const s of [-1, 1]) box.add(...at(y + 1.0, dz + s * 0.84, 0.5), 0.84, 0.05, 0.04, "#2b2f33");
            if (next() > 0.5) for (let i = 0; i < 16; i++) ball.add(...at(y + 0.98 + next() * 0.2, dz - 0.72 + i * 0.096, 0.95 + next() * 0.12), 0.17, 0.15, 0.17, next() > 0.45 ? "#5d8a3c" : pick(["#d9412f", "#e8788f", "#f0c04a"]), { kind: 4, random: next() });
          }
        }
      }
      // The ground floor: a door, and shops with awnings
      const doorAt = Math.floor(next() * bays);
      const awning = pick(["#c8402f", "#2f6b5f", "#e0a530", "#3a5f8a"]);
      const isShop = next() > 0.3;
      for (let bay = 0; bay < bays; bay++) {
        const dz = (bay + 0.5) * step - wide / 2;
        if (bay === doorAt) {
          box.add(...at(1.4, dz, 0.04), 0.12, 2.8, 1.34, trim);
          box.add(...at(1.28, dz, 0.085), 0.06, 2.5, 1.02, shutter);
          box.add(...at(2.42, dz, 0.12), 0.03, 0.34, 0.9, "#1c2430", { kind: 1, random: next() });
          box.add(...at(0.09, dz, 0.3), 0.6, 0.18, 1.5, "#a49a8c");
          continue;
        }
        box.add(...at(1.72, dz, 0.03), 0.1, 2.5, step * 0.84, isShop ? shutter : trim);
        box.add(...at(1.78, dz, 0.075), 0.04, 2.1, step * 0.72, "#1c2430", { kind: 1, random: next() * 0.5 });
        box.add(...at(1.78, dz, 0.1), 0.04, 2.1, 0.06, trim);
        if (isShop) {
          const stripes = 8;
          for (let i = 0; i < stripes; i++) box.add(...at(2.83, dz - step * 0.45 + ((i + 0.5) / stripes) * step * 0.9, 0.75), 1.5, 0.05, (step * 0.9) / stripes, i % 2 ? "#f3ead8" : awning, { kind: 5, roll: out * -0.36 });
        }
      }
      z -= wide;
    }
  }

  // Pavements, road, kerb
  box.add(0, -0.1, -25, HALF * 2 + 0.4, 0.2, 124, "#a79c8d", { kind: 3 });
  for (const side of [-1, 1]) {
    box.add(side * (HALF - 1.1), 0.03, -25, 2.2, 0.16, 124, "#c4b8a5", { kind: 0 });
    box.add(side * (HALF - 2.24), 0.035, -25, 0.16, 0.18, 124, "#d8cfbf");
  }
  // The low wall where the street ends, and the sea behind it
  box.add(0, 0.35, END - 3.4, 30, 0.9, 0.5, "#cfc4b0");

  // Lamps on both sides, trees on the sunny one
  for (let z = 27.5; z > END + 4; z -= 11) for (const side of [-1, 1]) {
    const at = z + (side > 0 ? -5.5 : 0);
    const x = side * 4.45;
    post.add(x, 2.1, at, 0.11, 4.2, 0.11, "#26302f");
    post.add(x, 0.25, at, 0.26, 0.5, 0.26, "#26302f");
    box.add(x, 4.42, at, 0.34, 0.5, 0.34, "#f5e6c0", { kind: 2 });
    roof.add(x, 4.68, at, 0.5, 0.22, 0.5, "#26302f");
  }
  const crowns = [];
  for (let z = -5; z > END + 4; z -= 11) {
    const [x, at] = [4.25, z + (next() - 0.5) * 0.8];
    const tall = 4.6 + next() * 1.4;
    post.add(x, tall * 0.32, at, 0.24, tall * 0.7, 0.24, "#5d4a3a");
    for (let i = 0; i < 9; i++) {
      const a = next() * TAU;
      const lean = 0.35 + next() * 0.55;
      const long = 1.2 + next() * 1.3;
      const y = tall * 0.55 + next() * 0.9;
      post.add(x + Math.sin(a) * Math.sin(lean) * long * 0.5, y + Math.cos(lean) * long * 0.5, at + Math.cos(a) * Math.sin(lean) * long * 0.5, 0.09, long, 0.09, "#5d4a3a", { tip: lean, turn: a });
    }
    const parts = Array.from({ length: 8 }, (_, i) => [Math.cos(i * 2.4) * (0.55 + next() * 0.65), next() * 1.9 - 0.75, Math.sin(i * 2.4) * (0.55 + next() * 0.65)]);
    for (let i = 0; i < 420; i++) {
      const part = parts[i % 8];
      const [a, b, r] = [next() * TAU, Math.acos(2 * next() - 1), 0.55 + 0.45 * Math.cbrt(next())];
      crowns.push({ x: x + part[0] + Math.sin(b) * Math.cos(a) * 0.95 * r, y: tall * 0.88 + part[1] + Math.cos(b) * 0.85 * r + 0.3, z: at + part[2] + Math.sin(b) * Math.sin(a) * 0.95 * r, size: 0.22 + next() * 0.26, turn: next() * 6, tone: next(), fall: next() });
    }
  }
  // Washing across the street, high up
  for (const [z, y] of [[-13, 9.2], [-37, 10.4], [-58, 8.8]]) {
    for (let i = 0; i < 24; i++) {
      const t = (i + 0.5) / 24;
      const sag = 4 * t * (1 - t) * 0.75;
      box.add((t - 0.5) * HALF * 2, y - sag, z, (HALF * 2) / 24 + 0.02, 0.022, 0.022, "#efe8d8", { roll: (0.5 - t) * -0.27 });
      if (i % 2 && i > 2 && i < 22) {
        const [w, h] = [0.55 + next() * 0.35, 0.7 + next() * 0.6];
        box.add((t - 0.5) * HALF * 2, y - sag - h / 2, z + 0.02, w, h, 0.03, pick(CLOTHS), { kind: 5, tip: (next() - 0.5) * 0.3 });
      }
    }
  }
  // Tables in front of a café, on the side that has the sun
  for (let i = 0; i < 4; i++) {
    const [x, z] = [5.35, -1.5 - i * 1.9];
    post.add(x, 0.48, z, 0.06, 0.75, 0.06, "#2b2f33");
    post.add(x, 0.86, z, 0.72, 0.045, 0.72, "#f3ead8");
    for (const s of [-1, 1]) {
      box.add(x, 0.56, z + s * 0.62, 0.42, 0.05, 0.4, "#b5452f");
      box.add(x, 0.82, z + s * 0.81, 0.42, 0.5, 0.04, "#b5452f");
      for (const c of [-1, 1]) box.add(x + c * 0.17, 0.33, z + s * 0.62, 0.035, 0.46, 0.035, "#2b2f33");
    }
  }
  for (const pile of [box, roof, post]) pile.done(scene);
  ball.fixed = ball.count;
  ball.done(scene);

  const green = new THREE.Color();
  const other = new THREE.Color();
  return {
    /** Buds, leaves, colours, bare. `warm` runs from 0 in the middle of winter to 1 in that of summer, `isFalling` after it. */
    grow({ leaf, blossom, autumn }) {
      ball.count = ball.fixed;
      for (const one of crowns) {
        const here = Math.min(1, Math.max(0, (leaf * 1.25 - one.fall * 0.45) / 0.8));
        if (here < 0.05) continue;
        green.setRGB(0.16 + one.tone * 0.13, 0.3 + one.tone * 0.16, 0.07);
        green.lerp(other.setRGB(0.95, 0.62, 0.66).lerp(tone.setRGB(1, 0.9, 0.88), one.tone), blossom);
        green.lerp(other.setRGB(0.85, 0.2 + one.tone * 0.3, 0.03), autumn);
        const s = one.size * (0.35 + 0.65 * here);
        const i = ball.add(one.x, one.y, one.z, s * 1.25, s, s * 1.25, "#fff", { kind: 4, turn: one.turn, random: one.tone });
        if (i >= 0) ball.mesh.setColorAt(i, green);
      }
      ball.mesh.count = ball.count;
      ball.mesh.instanceMatrix.needsUpdate = ball.mesh.instanceColor.needsUpdate = true;
      ball.geometry.attributes.kind.needsUpdate = true;
    },
    /** Whether the sun reaches a point, by the big blocks alone. */
    isLit(x, y, z, sun) {
      if (sun.y <= 0.005) return false;
      if (Math.abs(sun.x) < 1e-4) return true;
      const side = Math.sign(sun.x);
      const far = (side * HALF - x) / sun.x;
      const [atY, atZ] = [y + sun.y * far, z + sun.z * far];
      const house = houses.find((one) => one.side === side && atZ <= one.to && atZ > one.from);
      return !house || atY > house.high + 0.6;
    },
  };
}

/** Those who live here. They walk where it is good to walk. */
export function crowd(scene, many) {
  const next = chance(91);
  const parts = {
    body: new Pile(new THREE.LatheGeometry([[0, 0.98], [0.2, 0.95], [0.42, 0.84], [0.5, 0.66], [0.43, 0.1], [0.5, -0.55], [0.56, -0.95], [0, -0.95]].map(([x, y]) => new THREE.Vector2(x, y)).reverse(), 14), many),
    arm: new Pile(new THREE.CapsuleGeometry(0.5, 3.6, 3, 8).translate(0, -1.9, 0), many * 2),
    head: new Pile(new THREE.SphereGeometry(0.5, 14, 10), many),
    hair: new Pile(new THREE.SphereGeometry(0.5, 12, 8, 0, TAU, 0, 1.9), many),
    leg: new Pile(new THREE.BoxGeometry(1, 1, 1).translate(0, -0.5, 0), many * 2),
  };
  const coats = ["#b5452f", "#2f4a68", "#d9a441", "#4d6b57", "#8a5a6b", "#e9dfc9", "#30343a", "#7f93a6", "#c46a3f"];
  const skins = ["#e3b48f", "#c98d63", "#8a5a3c", "#5e3b28", "#f0c8a6"];
  const people = Array.from({ length: many }, (_, i) => ({
    z: 6 - (i / many) * 80 + next() * 2,
    x: (next() > 0.5 ? 1 : -1) * (4.6 + next() * 0.9),
    lane: next(),
    way: next() > 0.5 ? 1 : -1,
    speed: 0.75 + next() * 0.6,
    tall: 0.86 + next() * 0.2 - (i % 7 === 3 ? 0.42 : 0),
    phase: next() * 6,
    coat: coats[Math.floor(next() * coats.length)],
    skin: skins[Math.floor(next() * skins.length)],
    dark: ["#1c1512", "#4a2c18", "#8d6a3c", "#cfc7bb"][Math.floor(next() * 4)],
    turn: 0,
    here: 0,
    home: next(),
  }));
  for (const pile of Object.values(parts)) {
    pile.count = 0;
    scene.add(pile.mesh);
  }
  return {
    people,
    draw() {
      for (const pile of Object.values(parts)) pile.count = 0;
      for (const one of people) {
        if (one.here < 0.02) continue;
        const t = one.tall * one.here;
        const bob = Math.abs(Math.sin(one.phase)) * 0.035 * one.moving;
        const y = 0.1 + bob;
        parts.body.add(one.x, y + 1.08 * t, one.z, 0.42 * t, 0.42 * t, 0.29 * t, one.coat, { kind: 5, turn: one.turn });
        parts.head.add(one.x, y + 1.63 * t, one.z, 0.225 * t, 0.27 * t, 0.24 * t, one.skin, { kind: 5, turn: one.turn });
        parts.hair.add(one.x + Math.sin(one.turn) * -0.02, y + 1.655 * t, one.z - Math.cos(one.turn) * 0.02, 0.255 * t, 0.29 * t, 0.27 * t, one.dark, { kind: 5, turn: one.turn, tip: -0.25 });
        for (const s of [-1, 1]) {
          const swing = Math.sin(one.phase + (s > 0 ? Math.PI : 0)) * 0.42 * one.moving;
          parts.arm.add(one.x + Math.cos(one.turn) * 0.2 * s * t, y + 1.4 * t, one.z - Math.sin(one.turn) * 0.2 * s * t, 0.1 * t, 0.125 * t, 0.11 * t, one.coat, { kind: 5, turn: one.turn, tip: -swing * 0.8, roll: s * 0.09 });
          parts.leg.add(one.x + Math.cos(one.turn) * 0.085 * s * t, y + 0.8 * t, one.z - Math.sin(one.turn) * 0.085 * s * t, 0.13 * t, 0.8 * t, 0.15 * t, "#2c2b30", { kind: 5, turn: one.turn, tip: swing });
        }
      }
      for (const pile of Object.values(parts)) {
        pile.mesh.count = pile.count;
        pile.mesh.instanceMatrix.needsUpdate = pile.mesh.instanceColor.needsUpdate = pile.geometry.attributes.kind.needsUpdate = true;
      }
    },
  };
}

/** The cat. It knows where the sun is. */
export function cat(scene) {
  const group = new THREE.Group();
  const fur = paint({ color: 0x1d1a1c });
  const add = (geometry, x, y, z, w, h, d, turn = [0, 0, 0]) => {
    geometry.setAttribute("kind", new THREE.Float32BufferAttribute(new Array(geometry.attributes.position.count * 2).fill(0).map((_, i) => (i % 2 ? 0.3 : 5)), 2));
    const mesh = new THREE.Mesh(geometry, fur);
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, d);
    mesh.rotation.set(...turn);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  };
  const body = add(new THREE.CapsuleGeometry(0.5, 0.9, 6, 14), 0, 0.15, 0, 0.21, 0.22, 0.2, [Math.PI / 2, 0, 0]);
  const head = add(new THREE.SphereGeometry(0.5, 14, 12), 0, 0.27, 0.24, 0.17, 0.155, 0.16);
  const ears = [-1, 1].map((s) => add(new THREE.ConeGeometry(0.5, 1, 4), s * 0.045, 0.355, 0.235, 0.06, 0.075, 0.04, [0, 0, -s * 0.25]));
  const tail = [0, 1, 2, 3, 4].map((i) => add(new THREE.SphereGeometry(0.5, 8, 8), 0, 0.12, -0.2 - i * 0.05, 0.06, 0.06, 0.09));
  const legs = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([x, z]) => add(new THREE.CylinderGeometry(0.5, 0.5, 1, 8).translate(0, -0.5, 0), x * 0.05, 0.14, z * 0.13, 0.04, 0.14, 0.04));
  group.scale.setScalar(1.5);
  scene.add(group);
  return { group, body, head, ears, tail, legs };
}
