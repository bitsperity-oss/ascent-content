// From the scene to the picture: what the glass sees, the glass over it, and a little light that spills.
import * as THREE from "three";

const PLAIN = "varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";
export function lens(renderer) {
  const half = (samples, depthBuffer = true) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples, depthBuffer });
  const [seen, whole] = [half(4), half(4)];
  const small = [half(0, false), half(0, false), half(0, false), half(0, false)];
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  quad.frustumCulled = false;
  const eye = new THREE.OrthographicCamera();
  const shader = (uniforms, fragmentShader) => new THREE.ShaderMaterial({ uniforms, vertexShader: PLAIN, fragmentShader, depthTest: false, depthWrite: false });
  const copy = shader({ from: { value: null } }, "uniform sampler2D from;varying vec2 vUv;void main(){gl_FragColor=texture2D(from,vUv);}");
  const blur = shader({ from: { value: null }, step: { value: new THREE.Vector2() }, low: { value: 0 } }, `uniform sampler2D from;uniform vec2 step;uniform float low;varying vec2 vUv;
    void main(){vec3 c=vec3(0.);float n=0.;for(int i=-5;i<=5;i++){float w=exp(-float(i*i)/9.);vec3 s=texture2D(from,vUv+step*float(i)).rgb;s*=smoothstep(low,low+.8,max(s.r,max(s.g,s.b))+1e-4);c+=min(s,vec3(6.))*w;n+=w;}gl_FragColor=vec4(c/n,1.);}`);
  const last = shader({ from: { value: null }, near: { value: null }, wide: { value: null }, time: { value: 0 }, light: { value: 1 }, night: { value: 0 }, dim: { value: 0 } }, `uniform sampler2D from,near,wide;uniform float time,light,night,dim;varying vec2 vUv;
    vec3 film(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
    void main(){vec3 c=texture2D(from,vUv).rgb+texture2D(near,vUv).rgb*.09+texture2D(wide,vUv).rgb*.13;
    vec2 d=vUv-vec2(.5,.52);c*=1.-dot(d,d)*mix(.55,1.1,night);c*=light*(1.-dim);c=film(c);
    c=mix(c,c*c*(3.-2.*c),.22);c=mix(1.055*pow(c,vec3(1./2.4))-.055,c*12.92,step(c,vec3(.0031)));
    float g=fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5;gl_FragColor=vec4(c+g*.018,1.);}`);
  const pass = (material, target) => {
    quad.material = material;
    renderer.setRenderTarget(target);
    renderer.render(quad, eye);
  };
  return {
    last: last.uniforms,
    resize(width, height) {
      seen.setSize(width, height);
      whole.setSize(width, height);
      small.forEach((one, i) => one.setSize(Math.max(1, width >> (i < 2 ? 2 : 4)), Math.max(1, height >> (i < 2 ? 2 : 4))));
    },
    draw({ scene, camera, glass, uniforms, tag }) {
      const isNear = tag.getWorldPosition(new THREE.Vector3()).z > 0;
      tag.visible = !isNear;
      renderer.setRenderTarget(seen);
      renderer.clear();
      renderer.render(scene, camera);
      copy.uniforms.from.value = uniforms.seen.value = seen.texture;
      uniforms.size.value.set(seen.width, seen.height);
      renderer.setRenderTarget(whole);
      renderer.clear();
      pass(copy, whole);
      renderer.render(glass, camera);
      if (isNear) {
        tag.visible = true;
        camera.layers.set(1);
        renderer.shadowMap.autoUpdate = false;
        renderer.render(scene, camera);
        renderer.shadowMap.autoUpdate = true;
        camera.layers.set(0);
      }
      let from = whole.texture;
      for (let i = 0; i < 4; i++) {
        blur.uniforms.from.value = from;
        blur.uniforms.low.value = i ? -1 : 0.95;
        blur.uniforms.step.value.set(i % 2 ? 0 : 1.6 / small[i].width, i % 2 ? 1.6 / small[i].height : 0);
        pass(blur, small[i]);
        from = small[i].texture;
      }
      last.uniforms.from.value = whole.texture;
      last.uniforms.near.value = small[1].texture;
      last.uniforms.wide.value = small[3].texture;
      pass(last, null);
    },
  };
}
