// A camera in a dark room whose shutter stays open. What shines stays in the picture, longer where it was slow.
const SAME = "#version 300 es\nprecision highp float;";
const HUES = `
// Every light has its own colour, and all of them together are white.
vec3 hue(float k,float many){if(many>1.5&&many<2.5)return k<.5?vec3(1.,.4,.06):vec3(.0,.6,.94);
 if(many<1.5)return vec3(1.);
 return vec3((exp(-pow((k-.13)/.25,2.))+.42*exp(-pow((k-1.)/.17,2.)))/0.404,exp(-pow((k-.46)/.23,2.))/0.407,exp(-pow((k-.86)/.25,2.))/0.348)*.93+vec3(.07);}`;

export class Room {
  constructor(canvas) {
    const gl = (this.gl = canvas.getContext("webgl2", { antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: "high-performance" }));
    gl.getExtension("EXT_color_buffer_float");
    gl.getExtension("EXT_color_buffer_half_float");
    gl.getExtension("OES_texture_float_linear");
    this.corner = this.fill([-1, -1, 1, -1, -1, 1, 1, 1]);
    this.empty = gl.createVertexArray();
    this.lineArray = gl.createVertexArray();
    this.way = gl.createBuffer();
    this.now = gl.createBuffer();
    this.targets = {};
    // A piece of the way of a light: the same light on every piece, so a fast one is thin and a slow one burns.
    this.trace = this.program(
      `layout(location=0)in vec2 corner;layout(location=1)in vec2 a;layout(location=2)in vec2 b;uniform vec4 view;uniform float wide,many;uniform vec2 pixels;out vec2 at;flat out float len;flat out vec3 colour;${HUES}
void main(){vec2 p=(a*view.xy+view.zw)*pixels*.5,q=(b*view.xy+view.zw)*pixels*.5;vec2 d=q-p;len=length(d);d=len>1e-4?d/len:vec2(1.,0.);vec2 n=vec2(-d.y,d.x);float r=wide*3.;
 at=vec2(corner.x>0.?len+r:-r,corner.y*r);vec2 s=p+d*at.x+n*at.y;gl_Position=vec4(s/pixels*2.,0.,1.);int m=int(many);colour=hue(many>1.?float(gl_InstanceID%m)/(many-1.):.5,many);}`,
      `in vec2 at;flat in float len;flat in vec3 colour;uniform float wide,energy;out vec4 o;
// The light of a point that runs from one end to the other
float erf1(float x){return sign(x)*sqrt(1.-exp(-1.2732395*x*x));}
void main(){float k=1./(wide*1.0);float across=exp(-at.y*at.y*k*k);float l=max(len,.01);float along=(erf1((at.x)*k)-erf1((at.x-l)*k))/l;o=vec4(colour*energy*across*along,1.);}`,
    );
    this.arms = this.program(
      `layout(location=0)in vec2 corner;layout(location=1)in vec2 a;layout(location=2)in vec2 b;uniform vec4 view;uniform float wide,many;uniform vec2 pixels;out vec2 at;flat out float len;flat out vec3 colour;${HUES}
void main(){vec2 p=(a*view.xy+view.zw)*pixels*.5,q=(b*view.xy+view.zw)*pixels*.5;vec2 d=q-p;len=length(d);d/=max(len,1e-4);vec2 n=vec2(-d.y,d.x);float r=wide*2.;
 at=vec2(corner.x>0.?len+r:-r,corner.y*r);vec2 s=p+d*at.x+n*at.y;gl_Position=vec4(s/pixels*2.,0.,1.);int m=int(many);colour=hue(many>1.?float(gl_InstanceID%m)/(many-1.):.5,many);}`,
      `in vec2 at;flat in float len;flat in vec3 colour;uniform float wide,energy,tip;out vec4 o;
void main(){float x=clamp(at.x,0.,len);float d=length(vec2(at.x-x,at.y))/wide;float body=smoothstep(1.,.55,d);float t=x/max(len,1.);
 float shine=(.35+.65*exp(-pow((at.y/wide+.35)*2.6,2.)));float lamp=mix(.12,1.,tip*pow(t,5.)+(1.-tip)*.12);o=vec4((vec3(.62,.42,.22)*.34+colour*lamp*.6)*shine*body*energy,1.);}`,
    );
    this.lamp = this.program(
      `layout(location=0)in vec2 corner;layout(location=1)in vec2 a;uniform vec4 view;uniform float wide,many;uniform vec2 pixels;out vec2 at;flat out vec3 colour;${HUES}
void main(){vec2 p=(a*view.xy+view.zw)*pixels*.5+corner*wide*9.;at=corner*9.;gl_Position=vec4(p/pixels*2.,0.,1.);colour=hue(many>1.?float(gl_InstanceID)/(many-1.):.5,many);}`,
      `in vec2 at;flat in vec3 colour;uniform float energy;out vec4 o;void main(){float r=dot(at,at);float ray=exp(-abs(at.x)*2.2-abs(at.y)*.55)+exp(-abs(at.y)*2.2-abs(at.x)*.55);o=vec4((colour*(exp(-r*.42)*1.5+exp(-r*.07)*.14)+vec3(1.)*exp(-r*.9)+colour*ray*.12)*energy*smoothstep(81.,40.,r),1.);}`,
    );
    const whole = "layout(location=0)in vec2 corner;out vec2 u;void main(){u=corner*.5+.5;gl_Position=vec4(corner,0.,1.);}";
    this.blur = this.program(whole, "in vec2 u;uniform sampler2D from,also;uniform float share,more;uniform vec2 by;out vec4 o;void main(){vec3 c=vec3(0.);float n=0.;for(int i=-6;i<=6;i++){float w=exp(-float(i*i)/12.);vec2 p=u+by*float(i);c+=(min(texture(from,p).rgb*share,vec3(40.))+(more>0.?texture(also,p).rgb*more:vec3(0.)))*w;n+=w;}o=vec4(c/n,1.);}");
    this.develop = this.program(whole, `in vec2 u;uniform sampler2D film,live,near,wide;uniform vec2 pixels;uniform vec4 view;uniform float time,exposure,wall,lit,soft;out vec4 o;
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*noise(p);p=mat2(1.6,1.2,-1.2,1.6)*p+5.;a*=.5;}return s;}
float plaster(vec2 p){p+=vec2(31.7,18.3);return fbm(p*2.3)*.6+fbm(p*9.)*.3+.1*noise(p*60.);}
void main(){vec2 p=((u*2.-1.)-view.zw)/view.xy;
 vec3 line=texture(film,u).rgb*exposure;
 // Where many ways cross and one is alone, both should be seen.
 float much=max(line.r,max(line.g,line.b));line*=pow(max(much,1e-4),-soft);line+=texture(live,u).rgb;
 vec3 glow=texture(near,u).rgb,far=texture(wide,u).rgb;
 // The wall behind takes the light of the lamps. Its bumps show most where the light comes from the side.
 float h=plaster(p),hx=plaster(p+vec2(.012,0.)),hy=plaster(p+vec2(0.,.012));vec2 g=vec2(hx-h,hy-h)/.012;
 vec2 e=5./pixels*pixels.y/200.;float lx=dot(texture(wide,u+vec2(e.x*4.,0.)).rgb-texture(wide,u-vec2(e.x*4.,0.)).rgb,vec3(.33)),ly=dot(texture(wide,u+vec2(0.,e.y*4.)).rgb-texture(wide,u-vec2(0.,e.y*4.)).rgb,vec3(.33));
 float side=1.-dot(g,vec2(lx,ly)/(dot(far,vec3(.33))+.02))*.24;
 vec3 paint=vec3(.68,.5,.43)*(.3+1.05*h);
 vec3 c=paint*(vec3(.0036,.0032,.0058)*lit*(1.2-.16*length(p))+far*2.4*clamp(side,.05,3.)+glow*.5)*wall;
 c+=glow*.34+line*1.25;
 // Film gives in slowly where there is too much light, and loses the colour there.
 float top=max(c.r,max(c.g,c.b));c=mix(c,vec3(top),smoothstep(1.6,9.,top)*.7);c=1.-exp(-c*1.35);c=mix(c,c*c*(3.-2.*c),.18);
 vec2 d=u-.5;c*=1.-dot(d,d)*.55;c=pow(c,vec3(.4545));
 float grain=hash(gl_FragCoord.xy+fract(time)*vec2(71.,113.))-.5;c+=grain*.035*(1.-.5*c.g);o=vec4(c,1.);}`);
  }
  program(vertex, fragment) {
    const { gl } = this;
    const it = gl.createProgram();
    for (const [kind, text] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const one = gl.createShader(kind);
      gl.shaderSource(one, `${SAME}${text}`);
      gl.compileShader(one);
      if (!gl.getShaderParameter(one, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(one));
      gl.attachShader(it, one);
    }
    gl.linkProgram(it);
    const places = new Map();
    return {
      it,
      at(name) {
        if (!places.has(name)) places.set(name, gl.getUniformLocation(it, name));
        return places.get(name);
      },
    };
  }
  fill(list) {
    const { gl } = this;
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(list), gl.STATIC_DRAW);
    return buffer;
  }
  target(name, width, height) {
    const { gl } = this;
    let one = this.targets[name];
    if (one?.width === width && one.height === height) return one;
    if (one) (gl.deleteTexture(one.texture), gl.deleteFramebuffer(one.frame));
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA16F, width, height);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    const frame = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    one = this.targets[name] = { texture, frame, width, height };
    return one;
  }
  resize(width, height, unit, middle) {
    this.gl.canvas.width = width;
    this.gl.canvas.height = height;
    this.width = width;
    this.height = height;
    // From metres to the screen: `unit` pixels for one, the hook `middle` below the upper edge
    this.unit = unit;
    this.view = [(unit * 2) / width, (unit * 2) / height, 0, 1 - 2 * middle];
    this.film = this.target("film", width, height);
    this.shown = 0;
    this.clear();
  }
  clear() {
    const { gl } = this;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.target("film", this.width, this.height).frame);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    this.shown = 0;
  }
  /** A new swing: its ways come into the memory of the graphics card as they are worked out. */
  take(swing) {
    const { gl } = this;
    this.swing = swing;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.way);
    gl.bufferData(gl.ARRAY_BUFFER, swing.way.byteLength, gl.DYNAMIC_DRAW);
    this.sent = 0;
    this.clear();
  }
  use(program, uniforms) {
    const { gl } = this;
    gl.useProgram(program.it);
    gl.uniform2f(program.at("pixels"), this.width, this.height);
    gl.uniform4fv(program.at("view"), this.view);
    for (const [name, value] of Object.entries(uniforms)) gl.uniform1f(program.at(name), value);
  }
  bind(slot, buffer, stride, offset, every) {
    const { gl } = this;
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(slot);
    gl.vertexAttribPointer(slot, 2, gl.FLOAT, false, stride, offset);
    gl.vertexAttribDivisor(slot, every);
  }
  /** Lets the film see the lights from where it was to `step`. Going back it begins again. */
  expose(step) {
    const { gl, swing } = this;
    if (!swing) return;
    const to = Math.min(step, swing.done);
    const { many } = swing;
    if (this.sent <= swing.done) {
      gl.bindBuffer(gl.ARRAY_BUFFER, this.way);
      gl.bufferSubData(gl.ARRAY_BUFFER, this.sent * many * 8, swing.way.subarray(this.sent * many * 2, (swing.done + 1) * many * 2));
      this.sent = swing.done + 1;
    }
    if (to < this.shown) this.clear();
    if (to === this.shown) return;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.film.frame);
    gl.viewport(0, 0, this.width, this.height);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    const wide = Math.max(0.95, this.unit * (many > 2 ? 0.0032 : 0.0062));
    this.use(this.trace, { wide, many, energy: ((this.unit / 170) * (many > 2 ? 300 : 460)) / swing.rate / many });
    gl.bindVertexArray(this.lineArray);
    this.bind(0, this.corner, 0, 0, 0);
    const most = 60000 - (60000 % many);
    for (let from = this.shown * many; from < to * many; from += most) {
      const start = from;
      this.bind(1, this.way, 8, start * 8, 1);
      this.bind(2, this.way, 8, (start + many) * 8, 1);
      const count = Math.min(most, to * many - start);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count);
    }
    this.shown = to;
  }
  /** The arms and the lamps as they are at this moment. */
  live(joints, tips, many, energy) {
    const { gl } = this;
    const live = this.target("live", this.width, this.height);
    gl.bindFramebuffer(gl.FRAMEBUFFER, live.frame);
    gl.viewport(0, 0, this.width, this.height);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (energy <= 0) return;
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    const list = new Float32Array(many * 6);
    list.set(joints, many * 2);
    list.set(tips, many * 4);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.now);
    gl.bufferData(gl.ARRAY_BUFFER, list, gl.STREAM_DRAW);
    gl.bindVertexArray(this.lineArray);
    this.bind(0, this.corner, 0, 0, 0);
    const wide = Math.max(1.1, this.unit * (many > 2 ? 0.006 : 0.013));
    const share = (many > 2 ? 9 : 1.35) / many;
    for (const [tip, from, to] of [[0, 0, many * 8], [1, many * 8, many * 16]]) {
      this.use(this.arms, { wide, many, energy: energy * share, tip });
      this.bind(1, this.now, 8, from, 1);
      this.bind(2, this.now, 8, to, 1);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, many);
    }
    this.use(this.lamp, { wide: Math.max(2, this.unit * (many > 2 ? 0.0085 : 0.017)), many, energy: (energy * (many > 2 ? 12 : 2.1)) / many });
    this.bind(1, this.now, 8, many * 16, 1);
    gl.disableVertexAttribArray(2);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, many);
  }
  draw({ time, exposure, soft = 0, wall = 1, lit = 1 }) {
    const { gl } = this;
    gl.disable(gl.BLEND);
    gl.bindVertexArray(this.empty);
    this.bind(0, this.corner, 0, 0, 0);
    const look = (texture, slot) => {
      gl.activeTexture(gl.TEXTURE0 + slot);
      gl.bindTexture(gl.TEXTURE_2D, texture);
    };
    const pass = (from, to, x, y, also) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, to.frame);
      gl.viewport(0, 0, to.width, to.height);
      gl.useProgram(this.blur.it);
      look(from.texture, 0);
      look((also ?? from).texture, 1);
      gl.uniform1i(this.blur.at("from"), 0);
      gl.uniform1i(this.blur.at("also"), 1);
      gl.uniform1f(this.blur.at("share"), also ? exposure : 1);
      gl.uniform1f(this.blur.at("more"), also ? 1 : 0);
      gl.uniform2f(this.blur.at("by"), x / to.width, y / to.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    const part = (name, by) => this.target(name, Math.max(2, Math.round(this.width / by)), Math.max(2, Math.round(this.height / by)));
    const live = this.target("live", this.width, this.height);
    // Both the film and the lamps throw light on the wall.
    const [a, b, c, d, e] = [part("a", 4), part("b", 4), part("c", 16), part("d", 16), part("e", 16)];
    const [f, g] = [part("f", 2), part("g", 2)];
    pass(this.film, f, 0.6, 0, live);
    pass(f, g, 0, 0.9);
    pass(g, a, 0.9, 0);
    pass(a, b, 0, 1.5);
    pass(b, a, 1.5, 0);
    pass(a, c, 1.3, 0);
    pass(c, d, 0, 2);
    pass(d, c, 2, 0);
    pass(c, e, 0, 3.4);
    pass(e, c, 3.4, 0);
    pass(c, e, 0, 1);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.width, this.height);
    this.use(this.develop, { time, exposure, soft, wall, lit });
    for (const [slot, [name, one]] of Object.entries([["film", this.film], ["live", live], ["near", a], ["wide", e]])) {
      look(one.texture, Number(slot));
      gl.uniform1i(this.develop.at(name), Number(slot));
    }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.activeTexture(gl.TEXTURE0);
  }
}
