// The sky of the year 1026, the sea under it, the island behind it. World: x is east, y is up, -z is north.
import * as THREE from "three";
import { COUNT, DATA, DRIFT } from "./stars.js";

export const RAD = Math.PI / 180;
const bytes = Uint8Array.from(atob(DATA), (one) => one.charCodeAt(0));
const places = new Int16Array(bytes.buffer, 0, COUNT * 3);
const bright = bytes.subarray(COUNT * 6, COUNT * 7);
const tint = bytes.subarray(COUNT * 7, COUNT * 8);
const drift = new THREE.Matrix3().set(...DRIFT.flat());

/** The stars as they stand now, for the end of the voyage. */
const today = new Float32Array(COUNT * 3);
const then = new Float32Array(COUNT * 3);
{
  const back = drift.clone().transpose();
  const v = new THREE.Vector3();
  for (let i = 0; i < COUNT; i++) {
    v.set(places[i * 3], places[i * 3 + 1], places[i * 3 + 2]).normalize();
    v.toArray(then, i * 3);
    v.applyMatrix3(back).toArray(today, i * 3);
  }
}
export const starAt = (i, century = 0) => new THREE.Vector3().fromArray(then, i * 3).lerp(new THREE.Vector3().fromArray(today, i * 3), century).normalize();

/** Turns the sky for a latitude in degrees and the sidereal time in hours. */
export function turnSky(matrix, latitude, hours) {
  const [s, c, t, u] = [Math.sin(latitude * RAD), Math.cos(latitude * RAD), Math.sin(hours * 15 * RAD), Math.cos(hours * 15 * RAD)];
  return matrix.set(-t, u, 0, u * c, t * c, s, u * s, t * s, -c);
}

/** The Milky Way goes with its stars: 0 is then, 1 is today. */
export function turnMilkyWay(century) {
  const still = [1, 0, 0, 0, 1, 0, 0, 0, 1];
  shared.old.value.elements = drift.elements.map((one, i) => one + (still[i] - one) * century);
}

export const shared = {
  sky: { value: new THREE.Matrix3() }, // from the sky to the world
  old: { value: drift.clone() }, // from the Milky Way of today to that of then
  milky: { value: null },
  time: { value: 0 },
  dawn: { value: 0 }, // 0 night, 1 the sun is about to rise
  sunward: { value: new THREE.Vector3(1, 0.02, 0.25).normalize() },
  cloud: { value: 0 },
  island: { value: 0 }, // how far it stands out of the sea
  way: { value: 270 * RAD }, // where it stands
  heave: { value: new THREE.Vector4() },
};

const COMMON = `
#define PI 3.14159265
uniform mat3 sky,old;uniform sampler2D milky;uniform float time,dawn,cloud,island,way;uniform vec3 sunward;
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*noise(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.;a*=.5;}return s;}
// Clouds lie on a ceiling, so they get small and dense towards the horizon.
float veil(vec3 d){float up=max(d.y,.0);vec2 p=d.xz/(up+.12);float n=fbm(p*.9+vec2(time*.02,time*.011));
 float low=smoothstep(.42,.72,fbm(normalize(d.xz+1e-5)*4.4+vec2(3.,up*24.)))*smoothstep(.16,.015,up)*.55;
 return clamp(max(smoothstep(.62-.75*cloud,.98-.62*cloud,n+.2*cloud),low*(1.-.4*dawn)),0.,1.);}`;

const HEAVEN = `
vec3 galaxy(vec3 d){vec3 e=(d*sky)*old;float ra=atan(e.y,e.x),de=asin(clamp(e.z,-1.,1.));vec2 uv=vec2(.5-ra/(2.*PI),.5+de/PI);
 vec3 c=textureGrad(milky,uv,vec2(min(.0006/max(cos(de),.01),.05),0.),vec2(0.,.0006+.004*smoothstep(1.2,1.5,abs(de)))).rgb;return c*c;}
vec3 heaven(vec3 d){float up=max(d.y,0.);float s=max(dot(d,sunward),0.);
 vec3 night=mix(vec3(.0068,.0165,.03),vec3(.0014,.003,.0085),pow(up,.38));
 night+=vec3(.004,.011,.009)*exp(-up*9.);
 vec3 c=night+galaxy(d)*vec3(.17,.175,.2)*(1.-exp(-up*7.))*(1.-dawn);
 vec3 high=mix(vec3(.03,.08,.2),vec3(.16,.33,.62),dawn),edge=mix(vec3(.5,.14,.05),vec3(1.5,.72,.36),dawn);
 float ring=exp(-up*mix(9.,4.2,s));
 vec3 day=mix(high,mix(vec3(.36,.2,.32),edge,pow(.5+.5*dot(normalize(d.xz+1e-5),normalize(sunward.xz)),1.8)),ring);
 day+=vec3(1.6,.8,.35)*pow(s,24.)*.6;
 c=mix(c,day,dawn*dawn*.92);
 float v=veil(d);vec3 dark=mix(vec3(.0035,.0055,.009),mix(vec3(.2,.19,.27),vec3(1.5,.62,.4),pow(.5+.5*dot(d,sunward),2.)*exp(-up*2.)),dawn*dawn);
 return mix(c,dark,v*.94);}
// The long back of a volcano, higher than anything a sailor knows.
float ridge(float a){float x=a/.36;float h=exp(-x*x*1.5)*.92+.1*exp(-pow((x+1.35)/.5,2.));h*=1.-.16*exp(-pow((x-.12)/.16,2.));
 h+=.03*(fbm(vec2(a*34.,1.))-.5)*smoothstep(0.,.4,h);return h*.205;}`;

const quad = () => {
  const g = new THREE.PlaneGeometry(2, 2);
  return g;
};

/** Sky, sea and island in one picture, a ray for every pixel. */
export function world(renderer) {
  // What the sea mirrors: the sky over the whole horizon, laid flat.
  const mirror = new THREE.WebGLRenderTarget(1280, 400, { type: THREE.HalfFloatType, depthBuffer: false });
  mirror.texture.wrapS = THREE.RepeatWrapping;
  const flat = new THREE.Scene();
  const flatSky = new THREE.Mesh(quad(), new THREE.ShaderMaterial({
    uniforms: shared,
    depthTest: false,
    vertexShader: "varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `varying vec2 u;${COMMON}${HEAVEN}void main(){float a=u.x*2.*PI,h=u.y*PI*.5;vec3 d=vec3(sin(a)*cos(h),sin(h),-cos(a)*cos(h));gl_FragColor=vec4(heaven(d),1.);}`,
  }));
  flatSky.frustumCulled = false;
  flat.add(flatSky);

  const uniforms = { ...shared, mirror: { value: mirror.texture }, inverse: { value: new THREE.Matrix4() }, eye: { value: new THREE.Vector3() }, bow: { value: 0 }, speed: { value: 0 }, sum: { value: 0 }, swell: { value: 0 }, ember: { value: 1 } };
  const far = new THREE.Mesh(quad(), new THREE.ShaderMaterial({
    uniforms,
    depthTest: false,
    depthWrite: false,
    vertexShader: "uniform mat4 inverse;varying vec3 ray;void main(){vec4 p=inverse*vec4(position.xy,1.,1.);ray=p.xyz/p.w;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `varying vec3 ray;uniform vec3 eye;uniform sampler2D mirror;uniform float bow,speed,sum,swell,ember;${COMMON}${HEAVEN}
vec3 reflected(vec3 d){float a=atan(d.x,-d.z)/(2.*PI);float h=asin(clamp(abs(d.y),0.,1.))/(PI*.5);return textureLod(mirror,vec2(a,h),1.).rgb;}
// Waves: long swell from the east, and the wind on top of it.
vec2 wave(vec2 p,vec2 dir,float k,float speedy,float sharp){float x=dot(p,dir)*k-time*speedy;float s=sin(x);return dir*k*cos(x)*exp((s-1.)*sharp);}
vec2 slope(vec2 p,float dist){vec2 g=vec2(0.);
 g+=wave(p,vec2(-.985,.17),.11,.82,.6)*.75*(1.+swell);g+=wave(p,vec2(-.6,-.8),.17,.98,.7)*.34;
 float f=exp(-dist*.004);
 g+=wave(p+1.7*sin(p.yx*.21),vec2(-.9,.44),.62,1.9,1.)*.17*f;g+=wave(p+1.3*sin(p.yx*.33+2.),vec2(-.74,-.67),.93,2.4,1.)*.12*f;
 f=exp(-dist*.018);if(f<.02)return g;vec2 q=p*1.15+vec2(time*.8,time*.25);float e=.12;
 float n=fbm(q),nx=fbm(q+vec2(e,0.)),ny=fbm(q+vec2(0.,e));g+=vec2(nx-n,ny-n)/e*.3*f;return g;}
void main(){vec3 d=normalize(ray);vec3 c;float horizon=-.0004;
 if(d.y>horizon){c=heaven(vec3(d.x,max(d.y,0.),d.z));
  if(island>0.){float a=atan(d.x,-d.z)-way;a=atan(sin(a),cos(a));float h=ridge(a)*island,y=d.y+.004*(1.-island);
   // Three ridges, one behind the other. The first sun reaches the summit before anything else.
   float fade=dawn*dawn;vec3 haze=mix(vec3(.01,.02,.034),vec3(.42,.25,.36),fade);
   for(int i=0;i<3;i++){float k=float(i);
    float hill=i==0?h:(i==1?h*.62+island*.021*(fbm(vec2(a*17.,4.))-.42):island*(.006+.03*fbm(vec2(a*13.,9.)))*exp(-a*a*9.));
    float land=smoothstep(hill+.0008,hill-.0008,y)*step(.0004,hill);if(land<=0.)continue;
    float depth=hill-y;float slope=fbm(vec2(a*(34.+k*14.)+depth*26.*sign(a-.03),depth*30.+k*7.));float cut=fbm(vec2(a*150.-depth*60.,depth*50.));
    float sunny=smoothstep(.4,.62,slope*.75+cut*.25)*smoothstep(.03,.12,y)*(1.-k*.4);
    vec3 shade=mix(vec3(.17,.12,.26),vec3(.035,.05,.07),k*.5)*(.7+.6*slope);
    vec3 body=mix(vec3(.004,.006,.012),shade+vec3(1.02,.31,.14)*sunny,fade);
    body=mix(body,haze,(.16-.05*k)+.4*exp(-y*55.));c=mix(c,body,land);}
   // Clouds gather over land long before it can be seen.
   float bank=smoothstep(.4,.8,fbm(vec2(a*9.+time*.004,y*46.))+.24*exp(-pow((y-.083)/.016,2.)))*exp(-pow(a/.42,2.))*exp(-pow((y-.085)/.02,2.))*island;
   c=mix(c,mix(vec3(.012,.016,.024),vec3(1.35,.72,.5)*(.55+.7*smoothstep(.03,.075,y)),dawn*dawn),bank*.85);}
 }else{
  float t=eye.y/max(-d.y,.0005);vec2 p=eye.xz+d.xz*t;
  float near=exp(-t*.01);
  // The canoe stays where it is. The sea goes past under it.
  vec2 course=vec2(sin(bow),-cos(bow));vec2 q=p+course*sum;
  vec2 g=slope(q,t);g*=mix(.24,1.,near);
  vec3 n=normalize(vec3(-g.x,1.,-g.y));vec3 r=reflect(d,n);r.y=abs(r.y)+.004;r=normalize(r);
  float facing=max(dot(-d,n),0.);float f=.02+.98*pow(1.-facing,5.);
  vec3 deep=mix(vec3(.0012,.0045,.008),vec3(.02,.075,.1),dawn*dawn);
  c=mix(deep,reflected(r)*mix(1.25,.9,dawn),clamp(f*1.15,0.,1.));
  if(dawn>.01){float g2=pow(max(dot(r,sunward),0.),90.);c+=vec3(1.9,.9,.4)*g2*dawn;}
  // Small living lights wake wherever the hulls cut the water.
  vec2 k=vec2(dot(p,vec2(-course.y,course.x)),dot(p,course));float hull=min(abs(k.x-1.9),abs(k.x+1.9));
  float along=smoothstep(10.5,6.,k.y)*smoothstep(-60.,6.,k.y);float open=.2+max(0.,8.-k.y)*.05;
  float trail=exp(-pow(max(hull-.42,0.)/open,1.2))*along;
  if(trail>.004){float foam=pow(fbm(vec2(k.x*2.2,(k.y+sum)*.7)+.4*sin(vec2(k.y+sum,k.x)*1.3)),2.2);float spark=smoothstep(.93,1.,noise(vec2(k.x*13.,(k.y+sum)*13.)))*2.2;
  c+=vec3(.05,.62,.72)*trail*(foam*1.7+spark*foam*2.)*(.08+speed)*(1.-dawn*.85);
  c+=vec3(.55,.62,.66)*trail*foam*dawn*dawn*speed*1.2;
  c+=vec3(1.,.36,.08)*ember*.1*exp(-abs(k.x)*.7)*exp(-pow((k.y-1.)/4.,2.))*foam;}
  float crest=smoothstep(.55,1.25,length(g))*near*.5;if(crest>.004)c+=vec3(.03,.32,.4)*crest*smoothstep(.6,.9,fbm(q*2.3))*(1.-dawn)*(.6+swell);
  if(t>500.)c=mix(c,heaven(normalize(vec3(d.x,.004,d.z))),smoothstep(500.,2600.,t)*.75);
 }
 gl_FragColor=vec4(c,1.);}`,
  }));
  far.frustumCulled = false;
  far.renderOrder = -10;

  // The stars, once for the eye and once for the mirror
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(then, 3));
  g.setAttribute("now", new THREE.BufferAttribute(today, 3));
  const look = new Float32Array(COUNT * 4);
  const colour = new THREE.Color();
  for (let i = 0; i < COUNT; i++) {
    const [magnitude, bv] = [bright[i] / 30 - 1.5, tint[i] / 100 - 0.4];
    // From blue over white to the orange of old stars
    if (bv < 0.3) colour.setRGB(0.62, 0.77, 1).lerp(new THREE.Color(1, 1, 1), Math.max(0, (bv + 0.3) / 0.6));
    else colour.setRGB(1, 1, 1).lerp(new THREE.Color(1, 0.56, 0.26), Math.min(1, (bv - 0.3) / 1.3));
    look.set([colour.r, colour.g, colour.b, magnitude], i * 4);
  }
  g.setAttribute("look", new THREE.BufferAttribute(look, 4));
  const starUniforms = { ...shared, scale: { value: 1 }, century: { value: 0 }, chosen: { value: -1 }, glow: { value: 0 }, dim: { value: 1 } };
  const stars = (flatly) => new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms: starUniforms,
    transparent: true,
    depthWrite: false,
    depthTest: !flatly,
    blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec4 look;attribute vec3 now;uniform float scale,century,chosen,glow,dim;varying vec4 hue;varying float big;${COMMON}
void main(){vec3 d=sky*normalize(mix(position,now,century));float up=d.y;
 float flux=pow(10.,-.4*(look.w-1.));
 float air=1.-exp(-max(up,0.)*8.);
 float twinkle=1.+(.55*exp(-max(up,0.)*5.)+.12)*sin(time*(5.+hash(position.xy)*7.)+hash(position.yz)*40.);
 float mine=float(gl_VertexID)==chosen?glow:0.;
 float shine=flux*air*twinkle*(1.-dawn)*(1.-.985*veil(d));
 shine*=smoothstep(1.,.0,dawn*1.3);
 shine=shine*dim+mine*2.4*smoothstep(-.005,.03,up);
 big=clamp(1.7+2.6*pow(flux,.42),1.8,9.)*(1.+mine*1.2);
 hue=vec4(look.rgb,clamp(shine*(3.6/(big*big))*5.,0.,7.)*smoothstep(-.002,.006,up));
 ${flatly ? "float a=atan(d.x,-d.z)/(2.*PI);if(a<0.)a+=1.;gl_Position=vec4(a*2.-1.,asin(clamp(up,-1.,1.))/(PI*.5)*2.-1.,0.,1.);gl_PointSize=3.5+big*.45;hue.a*=.9;if(up<0.)gl_Position.x=9.;" : "vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*d,1.);gl_Position=p.xyww;gl_Position.z=p.w*.99999;gl_PointSize=big*scale*2.2;if(up<-.002)gl_Position.x=9e9;"}}`,
    fragmentShader: `varying vec4 hue;varying float big;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;float core=exp(-r*9.);float halo=exp(-r*2.6)*.09*smoothstep(3.,7.,big);
 float ray=smoothstep(5.,8.5,big)*.22*(exp(-abs(p.x)*22.-abs(p.y)*3.)+exp(-abs(p.y)*22.-abs(p.x)*3.));gl_FragColor=vec4(mix(hue.rgb,vec3(1.),core*.5)*(core+(halo+ray)*(1.-r))*hue.a,1.);}`,
  }));
  const here = stars(false);
  here.frustumCulled = false;
  here.renderOrder = -9;
  const there = stars(true);
  there.frustumCulled = false;
  flat.add(there);

  // The paths of the stars, for the last picture: one line for each, that grows with the night.
  const MANY = 2100;
  const STEPS = 30;
  const trail = new THREE.InstancedBufferGeometry();
  const at = [];
  for (let i = 0; i < STEPS; i++) for (const [t, side] of [[i, -1], [i + 1, -1], [i, 1], [i, 1], [i + 1, -1], [i + 1, 1]]) at.push(t / STEPS, side, 0);
  trail.setAttribute("position", new THREE.Float32BufferAttribute(at, 3));
  trail.setAttribute("star", new THREE.InstancedBufferAttribute(then.slice(0, MANY * 3), 3));
  trail.setAttribute("now", new THREE.InstancedBufferAttribute(today.slice(0, MANY * 3), 3));
  trail.setAttribute("look", new THREE.InstancedBufferAttribute(look.slice(0, MANY * 4), 4));
  trail.instanceCount = MANY;
  const trailUniforms = { ...starUniforms, grown: { value: 0 }, shown: { value: 0 }, pixel: { value: new THREE.Vector2() } };
  const trails = new THREE.Mesh(trail, new THREE.ShaderMaterial({
    uniforms: trailUniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec3 star,now;attribute vec4 look;uniform float grown,century,shown,scale;uniform vec2 pixel;varying vec4 hue;varying float side;uniform mat3 sky;
vec4 at(float t){vec3 s=normalize(mix(star,now,century));float a=t*grown;s.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*s.xy;vec3 d=sky*s;hue.a=smoothstep(-.002,.05,d.y);return projectionMatrix*vec4(mat3(viewMatrix)*d,1.);}
void main(){float t=position.x;vec4 b=at(t+.034),p=at(t);float up=hue.a;
 float flux=pow(10.,-.4*(look.w-1.));vec2 way=(b.xy/b.w-p.xy/p.w)*pixel;way=normalize(way+1e-6);float wide=clamp(.55+.8*pow(flux,.4),.6,2.6)*scale;
 p.xy+=vec2(-way.y,way.x)*position.y*wide/pixel*2.*p.w;side=position.y;
 hue=vec4(look.rgb*look.rgb,up*shown*clamp(pow(flux,.62)*.62,.03,2.6)*(1.-.75*t));if(p.w<.05||b.w<.05)p=vec4(9e9);gl_Position=p.xyww;gl_Position.z=p.w*.99998;}`,
    fragmentShader: "varying vec4 hue;varying float side;void main(){gl_FragColor=vec4(hue.rgb*hue.a*(1.-side*side),1.);}",
  }));
  trails.frustumCulled = false;
  trails.renderOrder = -8;

  const flatEye = new THREE.OrthographicCamera();
  let turn = true;
  return {
    parts: [far, here, trails],
    uniforms,
    stars: starUniforms,
    trails: trailUniforms,
    reflect() {
      // The sea is never quick enough to show that its mirror is one picture late.
      if ((turn = !turn)) return;
      renderer.setRenderTarget(mirror);
      renderer.clear();
      renderer.render(flat, flatEye);
      renderer.setRenderTarget(null);
    },
  };
}
