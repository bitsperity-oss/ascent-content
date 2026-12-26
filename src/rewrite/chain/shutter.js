import * as THREE from "three";

/**
 * Let the light in the joints trace a continuous path during the two
 * flights. A stack of repeating lines can appear to strobe or reverse
 * when the camera travels several floors between successive pictures.
 */
export function towerShutter(renderer, camera, height) {
  const size = new THREE.Vector2();
  const travel = new THREE.Vector4();
  const plate = { value: null };
  const shader = new THREE.ShaderMaterial({
    uniforms: { plate, travel: { value: travel } },
    depthWrite: false,
    depthTest: false,
    vertexShader: `
      varying vec2 at;
      void main() {
        at = uv;
        gl_Position = vec4(position.xy, 0., 1.);
      }
    `,
    fragmentShader: `
      uniform sampler2D plate;
      uniform vec4 travel;
      varying vec2 at;
      void main() {
        // Follow the projected vertical at this point, even when the
        // camera pitches or the vanishing point lies outside the frame.
        vec2 stepUV = (travel.xy - (2. * at - 1.) * travel.w) * .5;
        vec3 light = vec3(0.);
        for (int i = -12; i <= 12; ++i) {
          float t = float(i) / 25.;
          vec2 pos = at + stepUV * (t / (1. + t * travel.w));
          vec3 c = texture2D(plate, pos).rgb;
          light += c * c;
        }
        // Average the light, so narrow gold veins retain their warmth.
        gl_FragColor = vec4(sqrt(light / 25.), 1.);
      }
    `,
  });
  const image = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), shader);
  image.frustumCulled = false;
  return (speed, distance) => {
    // At speed a complete repeat is a uniform exposure. Near the end
    // of the shot it tapers to zero, leaving the payment in focus.
    const span = height * Math.tanh(speed * 0.036 / height);
    if (span < 0.002) return;
    renderer.getDrawingBufferSize(size);
    const frame = plate.value;
    if (!frame || frame.image.width !== size.x || frame.image.height !== size.y) {
      frame?.dispose();
      const next = new THREE.FramebufferTexture(size.x, size.y);
      next.minFilter = next.magFilter = THREE.LinearFilter;
      plate.value = next;
    }
    renderer.copyFramebufferToTexture(plate.value);
    travel.set(0, span, 0, 0).applyMatrix4(camera.matrixWorldInverse)
      .applyMatrix4(camera.projectionMatrix).divideScalar(distance);
    renderer.render(image, camera);
  };
}
