// The little that is needed to talk to the graphics card, and the way from light to picture.
export function createGl(canvas) {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: "high-performance", preserveDrawingBuffer: false });
  if (!gl) return undefined;
  const isDeep = Boolean(gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"));
  const canFloat = Boolean(gl.getExtension("EXT_color_buffer_float"));
  gl.getExtension("OES_texture_float_linear");

  const compile = (kind, text, name) => {
    const shader = gl.createShader(kind);
    gl.shaderSource(shader, `#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;\n${text}`);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(`${name}: ${gl.getShaderInfoLog(shader)}`);
    return shader;
  };
  /** A program with a function that sets uniforms by the kind they have in the shader. */
  function program(name, vertex, fragment) {
    const id = gl.createProgram();
    gl.attachShader(id, compile(gl.VERTEX_SHADER, vertex, `${name}, vertex`));
    gl.attachShader(id, compile(gl.FRAGMENT_SHADER, fragment, `${name}, fragment`));
    gl.linkProgram(id);
    if (!gl.getProgramParameter(id, gl.LINK_STATUS)) throw new Error(`${name}: ${gl.getProgramInfoLog(id)}`);
    const uniforms = {};
    let unit = 0;
    for (let i = 0; i < gl.getProgramParameter(id, gl.ACTIVE_UNIFORMS); i++) {
      const { name: full, type } = gl.getActiveUniform(id, i);
      const key = full.replace(/\[0\]$/, "");
      uniforms[key] = { at: gl.getUniformLocation(id, full), type, unit: type === gl.SAMPLER_2D ? unit++ : -1 };
    }
    return {
      use(values = {}) {
        gl.useProgram(id);
        for (const [key, value] of Object.entries(values)) {
          const one = uniforms[key];
          if (!one) continue;
          if (one.type === gl.SAMPLER_2D) {
            gl.activeTexture(gl.TEXTURE0 + one.unit);
            gl.bindTexture(gl.TEXTURE_2D, value);
            gl.uniform1i(one.at, one.unit);
          } else if (one.type === gl.FLOAT) typeof value === "number" ? gl.uniform1f(one.at, value) : gl.uniform1fv(one.at, value);
          else if (one.type === gl.FLOAT_VEC2) gl.uniform2fv(one.at, value);
          else if (one.type === gl.FLOAT_VEC3) gl.uniform3fv(one.at, value);
          else if (one.type === gl.FLOAT_VEC4) gl.uniform4fv(one.at, value);
          else if (one.type === gl.FLOAT_MAT3) gl.uniformMatrix3fv(one.at, false, value);
          else if (one.type === gl.FLOAT_MAT4) gl.uniformMatrix4fv(one.at, false, value);
          else gl.uniform1i(one.at, value);
        }
      },
    };
  }
  function texture({ width, height, data = null, inner = gl.RGBA8, format = gl.RGBA, type = gl.UNSIGNED_BYTE, filter = gl.LINEAR, wrap = gl.CLAMP_TO_EDGE, mips = false, from }) {
    const id = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, id);
    if (from) gl.texImage2D(gl.TEXTURE_2D, 0, inner, format, type, from);
    else gl.texImage2D(gl.TEXTURE_2D, 0, inner, width, height, 0, format, type, data);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    if (mips) gl.generateMipmap(gl.TEXTURE_2D);
    return id;
  }
  const kinds = canFloat ? { inner: gl.R11F_G11F_B10F, format: gl.RGB, type: gl.HALF_FLOAT } : isDeep ? { inner: gl.RGBA16F, format: gl.RGBA, type: gl.HALF_FLOAT } : { inner: gl.RGBA8, format: gl.RGBA, type: gl.UNSIGNED_BYTE };
  /** A picture to paint into. samples: soft edges, then finish() has to be called before it is read. */
  function target(width, height, { samples = 0, depth = false, clear = false } = {}) {
    const kind = clear ? { inner: isDeep ? gl.RGBA16F : gl.RGBA8, format: gl.RGBA, type: isDeep ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE } : kinds;
    const map = texture({ width, height, ...kind });
    const read = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, read);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, map, 0);
    let write = read;
    const buffers = [];
    const attach = (inner, slot, many) => {
      const buffer = gl.createRenderbuffer();
      gl.bindRenderbuffer(gl.RENDERBUFFER, buffer);
      if (many) gl.renderbufferStorageMultisample(gl.RENDERBUFFER, many, inner, width, height);
      else gl.renderbufferStorage(gl.RENDERBUFFER, inner, width, height);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, slot, gl.RENDERBUFFER, buffer);
      buffers.push(buffer);
    };
    if (samples) {
      write = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, write);
      attach(kind.inner, gl.COLOR_ATTACHMENT0, samples);
    }
    if (depth) attach(gl.DEPTH_COMPONENT24, gl.DEPTH_ATTACHMENT, samples);
    const one = {
      map, width, height,
      begin() {
        gl.bindFramebuffer(gl.FRAMEBUFFER, write);
        gl.viewport(0, 0, width, height);
      },
      finish() {
        if (write === read) return;
        gl.bindFramebuffer(gl.READ_FRAMEBUFFER, write);
        gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, read);
        gl.blitFramebuffer(0, 0, width, height, 0, 0, width, height, gl.COLOR_BUFFER_BIT, gl.NEAREST);
        if (depth) gl.invalidateFramebuffer?.(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT]);
      },
      remove() {
        gl.deleteTexture(map);
        gl.deleteFramebuffer(read);
        if (write !== read) gl.deleteFramebuffer(write);
        for (const buffer of buffers) gl.deleteRenderbuffer(buffer);
      },
    };
    return one;
  }
  function buffer(data, kind = gl.ARRAY_BUFFER, use = gl.STATIC_DRAW) {
    const id = gl.createBuffer();
    gl.bindBuffer(kind, id);
    gl.bufferData(kind, data, use);
    return id;
  }
  const empty = gl.createVertexArray();
  return {
    gl, program, texture, target, buffer,
    most: Math.min(4, gl.getParameter(gl.MAX_SAMPLES)),
    /** One large triangle over the whole target. */
    fill() {
      gl.bindVertexArray(empty);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    blank: empty,
  };
}

const FULL = "out vec2 uv;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}";

/** The lens: light that spills, the film, the grain. */
export function createLens(g) {
  const { gl } = g;
  const down = g.program("down", FULL, `in vec2 uv;out vec4 o;uniform sampler2D from;uniform vec2 px;uniform float first;
    vec3 s(vec2 d){vec3 c=min(texture(from,uv+d*px).rgb,vec3(24.));return first>.5?c/(1.+max(c.r,max(c.g,c.b))*.12):c;}
    void main(){vec3 c=s(vec2(0.))*.125;c+=(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125;
    c+=(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,-2.))+s(vec2(0.,2.)))*.0625;c+=(s(vec2(-2.,-2.))+s(vec2(2.,-2.))+s(vec2(-2.,2.))+s(vec2(2.,2.)))*.03125;o=vec4(c,1.);}`);
  const up = g.program("up", FULL, `in vec2 uv;out vec4 o;uniform sampler2D from;uniform vec2 px;uniform float much;
    void main(){vec3 c=texture(from,uv).rgb*4.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){if(x==0&&y==0)continue;c+=texture(from,uv+vec2(x,y)*px).rgb*(x==0||y==0?2.:1.);}o=vec4(c/16.*much,1.);}`);
  const last = g.program("last", FULL, `in vec2 uv;out vec4 o;uniform sampler2D from,glow;uniform float time,light,bloom,edge,shade;uniform vec2 size,eye;
    vec3 film(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
    void main(){vec2 c=uv-.5;float r=dot(c,c);
    vec3 a=vec3(texture(from,uv+c*r*edge).r,texture(from,uv).g,texture(from,uv-c*r*edge).b);
    vec3 b=texture(glow,uv).rgb;vec3 x=min(a,vec3(90.))+b*bloom;
    vec2 d=(uv-eye)*vec2(min(1.4,size.x/size.y),1.);x*=1.-.62*smoothstep(.15,1.15,length(d)*1.25);x*=light*(1.-shade*smoothstep(.40,.13,uv.y));
    x=film(x*1.05);x=mix(x,x*x*(3.-2.*x),.12);
    x=mix(1.055*pow(x,vec3(1./2.4))-.055,x*12.92,step(x,vec3(.0031)));
    float n=fract(sin(dot(gl_FragCoord.xy+fract(time)*vec2(61.,37.),vec2(12.9898,78.233)))*43758.5453)+fract(sin(dot(gl_FragCoord.yx+fract(time*.7)*47.,vec2(39.346,11.135)))*24634.633)-1.;
    o=vec4(x+n*(.010+.016*x.g),1.);}`);
  let scene;
  let steps = [];
  return {
    get scene() {
      return scene;
    },
    resize(width, height) {
      for (const one of [scene, ...steps]) one?.remove();
      scene = g.target(width, height, { samples: g.most, depth: true });
      steps = [];
      let [w, h] = [width, height];
      for (let i = 0; i < 6 && Math.min(w, h) > 12; i++) {
        [w, h] = [Math.max(2, w >> 1), Math.max(2, h >> 1)];
        steps.push(g.target(w, h));
      }
    },
    draw({ time, light, bloom = 0.1, edge = 0.005, shade = 0, eye = [0.5, 0.5] }) {
      scene.finish();
      gl.disable(gl.DEPTH_TEST);
      gl.disable(gl.BLEND);
      let from = scene;
      steps.forEach((step, i) => {
        step.begin();
        down.use({ from: from.map, px: [1 / from.width, 1 / from.height], first: i ? 0 : 1 });
        g.fill();
        from = step;
      });
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      for (let i = steps.length - 1; i > 0; i--) {
        steps[i - 1].begin();
        up.use({ from: steps[i].map, px: [1 / steps[i].width, 1 / steps[i].height], much: 0.92 });
        g.fill();
      }
      gl.disable(gl.BLEND);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      last.use({ from: scene.map, glow: steps[0].map, time, light, bloom: bloom / 3, edge, shade, size: [scene.width, scene.height], eye });
      g.fill();
    },
  };
}
