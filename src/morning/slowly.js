// The beginning is a lot of work: a valley, eighty people, a hundred programs for the graphics card. It is done in small pieces,
// so that the star that waits in the dark keeps breathing.
import { isCalm } from "../../shared/together/film.js";
import { home, place } from "../../shared/together/star.js";

const frame = () => new Promise((done) => {
  // Where nothing is shown there are no frames, and it goes on all the same.
  const late = setTimeout(done, 150);
  requestAnimationFrame(() => (clearTimeout(late), done()));
});
let began = 0;
/** Gives the picture a turn, but only when more than so many milliseconds have gone since the last one. */
export async function pause(most = 12) {
  if (performance.now() - began < most) return;
  await frame();
  began = performance.now();
}

/** The star waits, breathing. Gives back a function that brings it to where the opening begins. It stays lit until the class `lit` is taken away. */
export function wait() {
  const from = performance.now();
  let end;
  let done;
  const beat = () => {
    const now = performance.now();
    const t = (now - from) / 1000;
    const still = end === undefined ? 0 : Math.min(1, (now - end) / 350);
    const breath = (0.5 - 0.5 * Math.cos(t * 2.1)) * (1 - still);
    place({ ...home(), light: Math.min(1, t / 0.6) * (0.62 + 0.38 * Math.max(breath, still)), turn: 0, size: home().size * (0.86 + (isCalm ? 0 : 0.14 * breath)) });
    if (still < 1) return requestAnimationFrame(beat);
    document.body.classList.add("lit");
    done();
  };
  beat();
  return () => new Promise((is) => ([end, done] = [performance.now(), is]));
}

/** How many seconds the graphics card needs for one picture, without waiting for it: the quickest of three, because others use the card as well. */
export async function secondsFor(draw, gl) {
  let best = Infinity;
  for (let i = 0; i < 4; i++) {
    await frame();
    const from = performance.now();
    draw();
    const isDone = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    while (performance.now() - from < 400 && gl.clientWaitSync(isDone, 0, 0) === gl.TIMEOUT_EXPIRED) await new Promise((done) => setTimeout(done, 1));
    gl.deleteSync(isDone);
    // The first one makes the pictures it is drawn into.
    if (i) best = Math.min(best, performance.now() - from);
  }
  return best / 1000;
}

/**
 * Shows everything to the graphics card once, before anybody sees it. `show` hands over the programs of a thing as soon as it is there:
 * the card translates them while the next thing is made. `finish` waits for them and draws every thing once into a picture of a few dots,
 * so that its points and pictures are there as well.
 */
export function createWarm({ valley, day, THREE }) {
  const { renderer, scene, camera } = valley;
  const ONLY = 30;
  const jobs = []; // { thing, material, to }
  // Shadows and passes are drawn without the lamps of the valley, and that makes other programs.
  const bare = new THREE.Scene();
  bare.matrixWorldAutoUpdate = false;
  const known = new Set();
  const picture = (samples, type = THREE.HalfFloatType) => new THREE.WebGLRenderTarget(8, 8, { type, samples });
  // As the valley draws: the eye with smooth edges, the bay and the passes without, the shadows only as depth.
  const [eyes, plain, shadow] = [picture(4), picture(0), picture(0, THREE.UnsignedByteType)];
  const wearing = (thing, material, fn) => {
    const [own, { children }] = [thing.material, thing];
    Object.assign(thing, { material, children: [] });
    fn();
    Object.assign(thing, { material: own, children });
  };
  const add = (thing, material, to) => {
    const kind = [material.uuid, Boolean(thing.isSkinnedMesh), Boolean(thing.geometry?.attributes.color), to === shadow || Boolean(thing.isPass)].join();
    const isNew = !known.has(kind + to.uuid);
    if (thing.isPass || to === eyes || isNew) jobs.push({ thing, material, to });
    known.add(kind + to.uuid);
    if (known.has(kind)) return false;
    known.add(kind);
    renderer.setRenderTarget(to);
    wearing(thing, material, () => renderer.compile(thing, camera, to === shadow || thing.isPass ? bare : scene));
    renderer.setRenderTarget(null);
    return true;
  };
  const quads = [];
  const seen = new Set();
  return {
    /** Everything in it that has not been shown yet. isCaster: whether a mesh casts a shadow. */
    async show(group, isCaster = () => false) {
      day.adopt(group);
      const things = [];
      group.traverse((one) => (one.isMesh || one.isPoints || one.isSprite || one.isLine) && !seen.has(one) && things.push(one) && seen.add(one));
      for (const one of things) {
        if (isCaster(one)) day.cast(one);
        if (add(one, one.material, eyes)) await pause();
        if (one.layers.isEnabled(0)) add(one, one.material, plain);
      }
      for (const [mesh, material] of day.casters) if (things.includes(mesh) && add(mesh, material, shadow)) await pause();
    },
    /** The passes over the whole picture show themselves when it is drawn. Here they are only written down. */
    async passes() {
      const real = renderer.render;
      renderer.render = (what) => {
        if (what !== scene) what.traverse((one) => one.material && quads.push(Object.assign(new THREE.Mesh(one.geometry, one.material), { isPass: true })));
      };
      day.set({ tone: 2, az: 0.4, el: 0.31 });
      valley.draw(0);
      renderer.render = real;
      for (const quad of quads) {
        day.change(quad.material);
        if (add(quad, quad.material, plain)) await pause();
      }
    },
    async finish() {
      const late = performance.now() + 30000;
      while (performance.now() < late && renderer.info.programs.some((one) => !one.isReady())) await pause(0);
      const eye = camera.clone();
      eye.layers.set(ONLY);
      scene.updateMatrixWorld();
      scene.matrixWorldAutoUpdate = false;
      const before = [];
      scene.traverse((one) => {
        before.push([one, one.visible, one.frustumCulled, one.layers.mask]);
        Object.assign(one, { visible: true, frustumCulled: false });
        if (one.isLight) one.layers.enable(ONLY);
      });
      for (const { thing, material, to } of jobs) {
        const isBare = to === shadow || thing.isPass;
        thing.layers.enable(ONLY);
        renderer.setRenderTarget(to);
        if (isBare) bare.children = [thing];
        wearing(thing, material, () => renderer.render(isBare ? bare : scene, eye));
        thing.layers.disable(ONLY);
        await pause();
      }
      for (const [one, visible, isCulled, mask] of before) Object.assign(one, { visible, frustumCulled: isCulled }).layers.mask = mask;
      scene.matrixWorldAutoUpdate = true;
      renderer.setRenderTarget(null);
      for (const one of [eyes, plain, shadow]) one.dispose();
    },
  };
}
