// Hands as drawings of gold: a black lacquered body that hides what is behind it, and on it only lines. The outline comes from the
// angle to the eye and gets thicker where it is dark, as with a pen; the lines of the palm are drawn on a map; the light of the stone wakes a fine engraving.
import { Matrix4 } from "three/src/math/Matrix4.js";
import { Vector3 } from "three/src/math/Vector3.js";

const FINGERS = [[1, 2, 3, 4], [5, 6, 7, 8, 9], [10, 11, 12, 13, 14], [15, 16, 17, 18, 19], [20, 21, 22, 23, 24]];
const PARENT = new Int8Array(25).fill(0);
PARENT[0] = -1;
for (const finger of FINGERS) finger.forEach((bone, i) => (PARENT[bone] = i ? finger[i - 1] : 0));

// Degrees. bend: for thumb to little finger [first joint, second, third]; fan: how far each goes sideways.
export const POSES = {
  // An open hand in which something lies.
  hold: { bend: [[6, 8, 12], [16, 20, 12], [20, 22, 12], [24, 25, 14], [28, 28, 16]], fan: [-6, -5, 0, 4, 9], cup: 10, thumbOut: 4 },
  // Closed around the stone.
  shut: { bend: [[34, 34, 46], [70, 84, 36], [73, 88, 38], [74, 88, 38], [70, 84, 36]], fan: [8, 2, 0, -1, -2], cup: 14, thumbOut: -44 },
  // Asking.
  ask: { bend: [[0, 4, 6], [6, 10, 6], [9, 12, 7], [13, 15, 8], [18, 18, 10]], fan: [-14, -7, -1, 5, 12], cup: 4, thumbOut: 10 },
  flat: { bend: [[-2, 0, 2], [-2, 3, 2], [0, 4, 2], [2, 5, 3], [4, 7, 4]], fan: [-16, -6, 0, 5, 11], cup: 0, thumbOut: 12 },
  // Closed around something small and light.
  keep: { bend: [[22, 18, 20], [44, 42, 22], [50, 46, 24], [54, 48, 24], [56, 48, 26]], fan: [4, 0, 0, 0, 2], cup: 14, thumbOut: -16 },
  // With two fingers and the thumb.
};
export const mixPose = (a, b, k) => ({
  bend: a.bend.map((finger, i) => finger.map((v, j) => v + (b.bend[i][j] - v) * (Array.isArray(k) ? k[i] : k))),
  fan: a.fan.map((v, i) => v + (b.fan[i] - v) * (Array.isArray(k) ? k[i] : k)),
  cup: a.cup + (b.cup - a.cup) * (Array.isArray(k) ? k[4] : k),
  thumbOut: a.thumbOut + (b.thumbOut - a.thumbOut) * (Array.isArray(k) ? k[0] : k),
});

/** Paints the lines of a palm (red) and of the back with its nails (green), where the hand lies flat. */
function drawMap(g) {
  const size = 1024;
  const canvas = Object.assign(document.createElement("canvas"), { width: size, height: size });
  const c = canvas.getContext("2d");
  c.fillStyle = "#000";
  c.fillRect(0, 0, size, size);
  c.globalCompositeOperation = "lighter";
  c.lineCap = "round";
  const X = (x) => ((x + 0.7) / 1.6) * size;
  const Y = (y) => (1 - (y + 0.3) / 2.5) * size;
  /** A line that swells and thins like one of a pen. */
  const pen = (points, wide, color, strong = 1) => {
    const [a, b, d, e] = points;
    const n = 60;
    let before;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const u = 1 - t;
      const at = [0, 1].map((k) => a[k] * u ** 3 + 3 * b[k] * u * u * t + 3 * d[k] * u * t * t + e[k] * t ** 3);
      if (before) {
        const swell = Math.sin(Math.PI * Math.min(1, t * 0.97 + 0.03)) ** 0.7;
        c.strokeStyle = color;
        c.globalAlpha = strong * (0.25 + 0.75 * swell);
        c.lineWidth = Math.max(0.6, wide * swell);
        c.beginPath();
        c.moveTo(X(before[0]), Y(before[1]));
        c.lineTo(X(at[0]), Y(at[1]));
        c.stroke();
      }
      before = at;
    }
  };
  const palm = "#f00";
  const back = "#0f0";
  pen([[0.3, 0.73], [0.02, 0.72], [-0.1, 0.36], [0.05, 0.04]], 5, palm);
  pen([[0.3, 0.715], [0.12, 0.64], [-0.1, 0.62], [-0.33, 0.36]], 4.4, palm);
  pen([[-0.47, 0.6], [-0.22, 0.56], [-0.02, 0.66], [0.07, 0.83]], 4.6, palm);
  pen([[-0.03, 0.1], [-0.08, 0.3], [-0.02, 0.5], [-0.04, 0.78]], 2.2, palm, 0.6);
  pen([[-0.38, 0.12], [-0.3, 0.26], [-0.24, 0.36], [-0.2, 0.5]], 1.6, palm, 0.4);
  pen([[-0.24, 0.0], [-0.1, -0.045], [0.08, -0.045], [0.24, 0.02]], 3.2, palm, 0.9);
  pen([[-0.22, -0.045], [-0.08, -0.09], [0.08, -0.09], [0.22, -0.04]], 2.4, palm, 0.7);
  // The creases of the fingers: base, middle, end.
  const joints = [[[0.21, 0.98, 0.1], [0.19, 1.33, 0.085], [0.17, 1.575, 0.075]], [[0, 1.0, 0.1], [-0.06, 1.38, 0.088], [-0.09, 1.64, 0.078]], [[-0.21, 0.93, 0.095], [-0.3, 1.26, 0.082], [-0.37, 1.51, 0.072]], [[-0.41, 0.82, 0.085], [-0.47, 1.07, 0.07], [-0.53, 1.26, 0.062]]];
  const lean = [0.06, 0.02, -0.12, -0.2];
  // The fingers were made longer from their first joint on.
  const from = [[0.21, 0.89], [0, 0.92], [-0.19, 0.84], [-0.38, 0.74]];
  joints.forEach((finger, f) => finger.forEach((one) => ((one[0] = from[f][0] + (one[0] - from[f][0]) * 1.17), (one[1] = from[f][1] + (one[1] - from[f][1]) * 1.17), (one[2] *= 0.86))));
  joints.forEach((finger, f) => finger.forEach(([x, y, w], i) => {
    for (const [up, wide, strong] of i === 1 ? [[0.012, 3.4, 0.95], [-0.018, 2.4, 0.7]] : [[0, 3, 0.85]]) {
      const tilt = lean[f] * w;
      pen([[x - w, y + up - tilt], [x - w * 0.4, y + up - 0.02], [x + w * 0.4, y + up - 0.02], [x + w, y + up + tilt]], wide, palm, strong);
    }
    if (i) for (const up of [0.022, 0, -0.022]) pen([[x - w * 0.62, y + up], [x - w * 0.2, y + up * 1.9], [x + w * 0.2, y + up * 1.9], [x + w * 0.62, y + up]], 2, back, 0.6);
  }));
  pen([[0.5, 0.93], [0.55, 0.86], [0.6, 0.82], [0.68, 0.8]], 3, palm, 0.8);
  pen([[0.33, 0.7], [0.36, 0.62], [0.42, 0.56], [0.5, 0.53]], 2.6, palm, 0.6);
  // Nails: a long arch and the moon in it.
  [[0.152, 1.7, 0.056, 0.04], [-0.105, 1.775, 0.06, 0.05], [-0.4, 1.64, 0.056, 0.1], [-0.565, 1.375, 0.046, 0.14]].forEach(([x0, y0, w0, turn], f) => {
    const [x, y, w] = [from[f][0] + (x0 - from[f][0]) * 1.17, from[f][1] + (y0 - from[f][1]) * 1.17, w0 * 0.84];
    c.save();
    c.translate(X(x), Y(y));
    c.rotate(turn * -1.4);
    const [a, b] = [(w / 1.6) * size, (w / 2.5) * size];
    c.strokeStyle = back;
    c.globalAlpha = 0.9;
    c.lineWidth = 2.6;
    c.beginPath();
    c.moveTo(-a, -b * 0.9);
    c.bezierCurveTo(-a, b * 1.5, a, b * 1.5, a, -b * 0.9);
    c.bezierCurveTo(a * 0.6, -b * 1.7, -a * 0.6, -b * 1.7, -a, -b * 0.9);
    c.stroke();
    c.globalAlpha = 0.5;
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(-a * 0.62, b * 0.75);
    c.bezierCurveTo(-a * 0.3, b * 0.1, a * 0.3, b * 0.1, a * 0.62, b * 0.75);
    c.stroke();
    c.restore();
  });
  return g.texture({ from: canvas, mips: true });
}

const VERTEX = `layout(location=0)in vec3 pos;layout(location=1)in vec3 nor;layout(location=2)in uvec4 bone;layout(location=3)in vec4 much;
layout(location=4)in vec4 m0;layout(location=5)in vec4 m1;layout(location=6)in vec4 m2;layout(location=7)in vec4 more;layout(location=8)in vec4 tint;
uniform mat4 view;uniform sampler2D bones;out vec3 vW,vN,vR,vRn;out vec4 vMore,vTint;
mat4x3 get(uint b,int row){int x=int(b)*3;vec4 a=texelFetch(bones,ivec2(x,row),0),c=texelFetch(bones,ivec2(x+1,row),0),d=texelFetch(bones,ivec2(x+2,row),0);return mat4x3(a.x,c.x,d.x,a.y,c.y,d.y,a.z,c.z,d.z,a.w,c.w,d.w);}
void main(){vec3 p=pos*${(32767 / 12000).toFixed(6)};int row=int(more.x+.5);
mat4x3 m=get(bone.x,row)*much.x+get(bone.y,row)*much.y;if(much.z>0.)m+=get(bone.z,row)*much.z;if(much.w>0.)m+=get(bone.w,row)*much.w;
vec3 q=m*vec4(p,1.);vec3 n=m*vec4(nor,0.);mat3 r=mat3(m0.x,m1.x,m2.x,m0.y,m1.y,m2.y,m0.z,m1.z,m2.z);
vW=r*q+vec3(m0.w,m1.w,m2.w);vN=r*n;vR=p;vRn=nor;vMore=more;vTint=tint;gl_Position=view*vec4(vW,1.);}`;

const FRAGMENT = `in vec3 vW,vN,vR,vRn;in vec4 vMore,vTint;out vec4 o;
uniform sampler2D map;uniform vec3 eye,stone,stoneLight,window;uniform float ratio,far,grow,engrave,lineWide;
void main(){vec3 n=normalize(vN),v=normalize(eye-vW);float nv=dot(n,v);nv=max(nv,0.);
// How far the outline is away, in points: near it the angle grows with the root of the way.
float q=nv*nv;float slope=length(vec2(dFdx(q),dFdy(q)))+1e-5;float away=q/slope;
vec3 toStone=stone-vW;float d2=dot(toStone,toStone);vec3 l=toStone*inversesqrt(d2);
float wrap=max(0.,dot(n,l)*.8+.2);vec3 near=stoneLight*wrap/(.10+d2*2.2);
float win=max(0.,dot(n,window));float shade=clamp(win*1.1+dot(near,vec3(.33))*.5,0.,1.);
float dist=length(eye-vW);
float wide=lineWide*ratio*mix(1.75,.62,shade);
float edge=1.-smoothstep(wide*.45,wide*.45+max(1.,wide*.8),away);
// The second, softer line inside gives the edge its roundness.
float soft=exp(-away/(wide*5.5+2.));
vec2 at=vec2((vR.x+.7)/1.6,(vR.y+.3)/2.5);vec4 lines=texture(map,vec2(at.x,1.-at.y));
float palm=smoothstep(-.1,.45,vRn.z),backside=smoothstep(.1,.55,-vRn.z);
float crease=(lines.r*palm+lines.g*backside)*smoothstep(.12,.4,nv);
// A fine engraving, awake where light falls.
float lum=clamp(dot(near,vec3(.4))*.9+win*win*win*.34+vMore.z*palm*.4*exp(-dot(vR.xy-vec2(0.,.5),vR.xy-vec2(0.,.5))*6.)-.05,0.,1.);
float h=(vR.y*50.+sin(vR.x*7.)*1.6+vR.z*20.);float fh=fwidth(h);float t=abs(fract(h)-.5)*2.;
float cut=mix(.0,.62,lum);float hatch=smoothstep(1.-cut-fh*1.6,1.-cut+fh*1.6,t)*clamp(1.2-fh*1.9,0.,1.)*step(.02,cut);
float fade=smoothstep(-1.15,-.02,vR.y);fade*=fade;
float come=vMore.y;float front=1.;
if(grow>0.){float r=sqrt(d2);front=smoothstep(grow,grow-.35,r);fade+=smoothstep(.16,0.,abs(r-grow+.1))*3.*step(r,grow+.1)*step(grow,4.);}
vec3 gold=vTint.rgb;
vec3 pale=mix(gold,vec3(1.,.93,.8),.55);
vec3 c=vec3(0.);
c+=gold*edge*(.55+1.1*win+.35*length(near));
c+=gold*soft*(.025+.09*win);
c+=mix(gold,near*.9+gold*.4,.5)*crease*(.35+.5*lum);
c+=(near*.55+gold*win*.35)*hatch*engrave*.8*smoothstep(-.9,.12,vR.y);
{float r=length(vec2((vR.x-.0),(vR.y-.47)));float s=vMore.z*exp(-r*r*7.)*palm;c+=vec3(1.,.62,.24)*s*(.06+.5*hatch*engrave+.35*crease+.2*edge);}
c+=near*vec3(.05,.055,.06)+gold*win*.012;
c+=vec3(.012,.02,.05)*soft;
c*=fade*front*come;
c*=exp(-max(0.,dist-far)*.09);
o=vec4(c,clamp(fade*2.2,0.,1.));}`;

export async function createHands(g) {
  const { gl } = g;
  const data = await (await fetch("hand.bin")).arrayBuffer();
  const [n0, f0, n1, f1] = new Uint32Array(data, 0, 4);
  let at = 16;
  const take = (Kind, count) => {
    const part = new Kind(data, at, count);
    at += Math.ceil((count * Kind.BYTES_PER_ELEMENT) / 4) * 4;
    return part;
  };
  const rest = take(Float32Array, 25 * 12);
  const most = 420;
  const each = new Float32Array(most * 20);
  const eachBuffer = g.buffer(each.byteLength, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW);
  const mesh = (n, f) => {
    const id = gl.createVertexArray();
    gl.bindVertexArray(id);
    const put = (slot, part, size, type, isNorm, isInt) => {
      g.buffer(part);
      gl.enableVertexAttribArray(slot);
      if (isInt) gl.vertexAttribIPointer(slot, size, type, 0, 0);
      else gl.vertexAttribPointer(slot, size, type, isNorm, 0, 0);
    };
    put(0, take(Int16Array, n * 4), 4, gl.SHORT, true);
    put(1, take(Int8Array, n * 4), 4, gl.BYTE, true);
    put(2, take(Uint8Array, n * 4), 4, gl.UNSIGNED_BYTE, false, true);
    put(3, take(Uint8Array, n * 4), 4, gl.UNSIGNED_BYTE, true);
    g.buffer(take(Uint16Array, f), gl.ELEMENT_ARRAY_BUFFER);
    gl.bindBuffer(gl.ARRAY_BUFFER, eachBuffer);
    for (let i = 0; i < 5; i++) {
      gl.enableVertexAttribArray(4 + i);
      gl.vertexAttribPointer(4 + i, 4, gl.FLOAT, false, 80, i * 16);
      gl.vertexAttribDivisor(4 + i, 1);
    }
    gl.bindVertexArray(null);
    return { id, f };
  };
  const [rough, fine] = [mesh(n0, f0), mesh(n1, f1)];
  const map = drawMap(g);
  const draw = g.program("hand", VERTEX, FRAGMENT);

  const home = Array.from({ length: 25 }, (_, i) => {
    const [x, y, z, p] = [0, 1, 2, 3].map((k) => new Vector3().fromArray(rest, i * 12 + k * 3));
    return new Matrix4().makeBasis(x, y, z).setPosition(p);
  });
  const back = home.map((m) => m.clone().invert());
  const local = home.map((m, i) => (PARENT[i] < 0 ? m.clone() : back[PARENT[i]].clone().multiply(m)));
  const ROWS = 24;
  const boneData = new Float32Array(75 * ROWS * 4);
  const bones = g.texture({ width: 75, height: ROWS, inner: gl.RGBA32F, type: gl.FLOAT, filter: gl.NEAREST, data: boneData });
  const now = home.map(() => new Matrix4());
  const [spin, one] = [new Matrix4(), new Matrix4()];
  const RAD = Math.PI / 180;
  /** Bends the hand of a row. Gives back where the bones are, in the space of the hand. */
  function pose(row, { bend, fan, cup, thumbOut }) {
    for (let i = 0; i < 25; i++) {
      const parent = PARENT[i];
      now[i].copy(local[i]);
      if (parent >= 0) now[i].premultiply(now[parent]);
      const f = i === 0 ? -1 : i < 5 ? 0 : Math.floor((i - 5) / 5) + 1;
      if (f < 0) continue;
      const k = f === 0 ? i - 1 : (i - 5) % 5;
      if (f === 0) {
        if (k === 0) now[i].multiply(spin.makeRotationY(-thumbOut * RAD)).multiply(one.makeRotationX(-bend[0][0] * RAD));
        else if (k < 3) now[i].multiply(spin.makeRotationX(-bend[0][k] * RAD));
      } else if (k === 0) now[i].multiply(spin.makeRotationX(-cup * [0, 0.1, 0.25, 0.6, 1][f] * RAD));
      else if (k < 4) {
        if (k === 1) now[i].multiply(one.makeRotationY(fan[f] * RAD));
        now[i].multiply(spin.makeRotationX(-bend[f][k - 1] * RAD));
      }
    }
    for (let i = 0; i < 25; i++) {
      const e = one.multiplyMatrices(now[i], back[i]).elements;
      const at = (row * 75 + i * 3) * 4;
      for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) boneData[at + r * 4 + k] = e[k * 4 + r];
    }
    return now;
  }
  return {
    pose, rows: ROWS,
    /** list: { m: Matrix4, row, come, tint: [r, g, b] }. isFine for the ones that are close. */
    draw(list, isFine, uniforms) {
      if (list.length === 0) return;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, bones);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 75, ROWS, gl.RGBA, gl.FLOAT, boneData);
      const { id, f } = isFine ? fine : rough;
      draw.use({ ...uniforms, bones, map });
      gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
      gl.enable(gl.CULL_FACE);
      gl.bindVertexArray(id);
      // Right hands, then left ones, which are mirrored and so turn the other way round.
      for (const isLeft of [false, true]) {
        const some = list.filter(({ m }) => m.determinant() < 0 === isLeft).slice(0, most);
        if (some.length === 0) continue;
        some.forEach(({ m, row, come = 1, tint = [1, 0.62, 0.2], sign = 0 }, i) => {
          const e = m.elements;
          for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) each[i * 20 + r * 4 + k] = e[k * 4 + r];
          each.set([row, come, sign, 0, ...tint, 0], i * 20 + 12);
        });
        gl.bindBuffer(gl.ARRAY_BUFFER, eachBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, each.byteLength, gl.DYNAMIC_DRAW);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, each.subarray(0, some.length * 20));
        gl.frontFace(isLeft ? gl.CW : gl.CCW);
        gl.drawElementsInstanced(gl.TRIANGLES, f, gl.UNSIGNED_SHORT, 0, some.length);
      }
      gl.bindVertexArray(null);
      gl.frontFace(gl.CCW);
      gl.disable(gl.CULL_FACE);
      gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
    },
  };
}
