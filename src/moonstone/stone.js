// The stone. Its skin is found by halving, then the ray bends into it and walks through sheets of light: thin curved layers as in a real
// moonstone, that flash where they mirror the window to the eye. So the blue wanders when the stone turns. A little of its shape comes from the key.
export const ENVIRONMENT = `
uniform float glare;uniform vec3 windowDir;
/** What the stone mirrors: black velvet, one tall window with a cross in it, and a little night from below. */
vec3 room(vec3 d,float soft){
vec3 z=windowDir,x=normalize(cross(vec3(0.,1.,0.),z)),y=cross(z,x);float f=dot(d,z);
vec3 c=mix(vec3(.004,.007,.018),vec3(.010,.022,.06),smoothstep(-.6,1.,d.y));
c+=vec3(.05,.10,.26)*pow(max(0.,-d.y),3.)*.7;
c+=vec3(.55,.32,.12)*exp(-pow((d.y+.42)*7.,2.))*.05;
if(f>0.){vec2 p=vec2(dot(d,x),dot(d,y))/f;vec2 s=vec2(.36,.52);vec2 a=abs(p)-s;
float e=(soft>0.?soft:min(.5,fwidth(p.x)+fwidth(p.y)))+.022;float in_=smoothstep(e,-e,max(a.x,a.y));
float bar=smoothstep(.018,.018+e,abs(p.x))*smoothstep(.018,.018+e,abs(p.y-.10));
vec3 sky=mix(vec3(.62,.80,1.15),vec3(1.2,1.12,1.02),smoothstep(-.5,.5,p.y+p.x*.4));
c+=sky*in_*bar*glare*(.42+.58*smoothstep(-.55,.5,p.y+p.x*.3));
c+=vec3(.25,.4,.8)*exp(-dot(p,p)*1.6)*glare*.018;}
return c;}`;

const VERTEX = `uniform mat4 view;uniform vec3 place,right,up;uniform float reach;out vec3 vW;
void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;vW=place+(right*p.x+up*p.y)*reach;gl_Position=view*vec4(vW,1.);}`;

const FRAGMENT = `in vec3 vW;out vec4 o;
uniform vec3 eye,place;uniform mat3 turn;uniform float many,size,time,flash,core,wake,ember,cloud;uniform vec4 seed;uniform mat4 view;uniform sampler2D fibre,behind;uniform vec3 coreAt;uniform vec2 screen;
${ENVIRONMENT}
const vec3 R=vec3(1.,.80,.56);
/** Smaller than nothing inside. p in lengths of the stone. */
float skin(vec3 p){vec3 q=p/R;q.y+=.10*q.x*q.x-.05;q.y/=1.+.20*q.x;q.z/=1.+.10*q.x-.06*q.y;
float l=length(q)+1e-5,s=q.y/l,c=q.x/l;float w=1.-q.z*q.z/(l*l);
float three=(4.*c*c*c-3.*c)*seed.x+(3.*s-4.*s*s*s)*seed.y;return l-1.-.075*three*w;}
vec3 normal(vec3 p){vec2 e=vec2(.004,0.);float f=skin(p);return normalize(vec3(skin(p+e.xyy),skin(p+e.yxy),skin(p+e.yyx))-f);}
/** The layers. Gives back where we are between them, and which way they look. */
float layer(vec3 q,out vec3 g){
float y=q.y*.62+q.z*.7846,z=q.z*.62-q.y*.7846;float A=1.25-q.x*q.x;
float a=q.x*2.3+z*2.2+seed.z,b=q.x*4.9-z*3.4+y*1.7+seed.w,c=z*8.3+q.x*2.1+seed.z*2.;
float f=y/A+.62*z*z+.16*q.x*q.x+.075*sin(a)+.026*sin(b)+.010*sin(c);
float ca=cos(a)*.075,cb=cos(b)*.026,cc=cos(c)*.010;
float gx=y*2.*q.x/(A*A)+.32*q.x+2.3*ca+4.9*cb+2.1*cc,gy=1./A+1.7*cb,gz=1.24*z+2.2*ca-3.4*cb+8.3*cc;
g=vec3(gx,gy*.62-gz*.7846,gy*.7846+gz*.62);return f;}
/** The sum over thin layers from F=0 on, so a step may be larger than a layer and nothing flickers. */
float sum(float F,float w){float f=fract(F)-.5;return floor(F)+smoothstep(-w,w,f);}
void main(){
mat3 back=transpose(turn);vec3 ro=back*(eye-place)/size,rd=normalize(back*(vW-eye));
float tc=-dot(ro/R,rd/R)/dot(rd/R,rd/R);
float best=skin(ro+rd*tc);{float s=.10;for(int i=0;i<4;i++){float a=skin(ro+rd*(tc-s)),b=skin(ro+rd*(tc+s));if(a<best){best=a;tc-=s;}else if(b<best){best=b;tc+=s;}s*=.5;}}
float soft=fwidth(best)*1.1;float cover=smoothstep(soft*.35,-soft*.65,best);
if(cover<=.002)discard;
float lo=tc-1.35,hi=tc;
if(best<0.)for(int i=0;i<9;i++){float m=(lo+hi)*.5;if(skin(ro+rd*m)>0.)lo=m;else hi=m;}
vec3 p=ro+rd*hi;vec3 n=normal(p);if(dot(n,rd)>-.02)n=normalize(n-rd*(dot(n,rd)+.02));
vec3 lamp=back*windowDir;
float nv=clamp(-dot(n,rd),0.,1.);float F=.043+.957*pow(1.-nv,5.);
vec3 mir=turn*reflect(rd,n);vec3 outer=room(mir,0.)*F;
// Into the stone.
vec3 r=refract(rd,n,1./1.52);
float a0=.02,a1=2.4;for(int i=0;i<9;i++){float m=(a0+a1)*.5;if(skin(p+r*m)<0.)a0=m;else a1=m;}
{float f=skin(p+r*a0),h=skin(p+r*a1);if(h-f>1e-6)a0-=f*(a1-a0)/(h-f);}float L=a0;vec3 e=p+r*L;vec3 ne=normal(e);
vec3 half_=normalize(normalize(lamp*vec3(1.,1.,1.)+n*.35)-r);
vec3 view_=-r;
vec3 c=vec3(0.);float keep=1.;
float dt=L/many;vec3 g;vec3 q0=p/R;float f0=layer(q0,g)*6.2;
vec3 dq=r/R*dt;
for(int i=0;i<20;i++){if(float(i)>=many)break;
vec3 q1=q0+dq;vec3 g1;float f1=layer(q1,g1)*6.2;float df=f1-f0;
float w=.10;
float thin=abs(df)>.02?(sum(f1,w)-sum(f0,w))/df:smoothstep(-w,w,fract(f0)-.5+.0)*(1.-smoothstep(-w,w,fract(f0)-.5))*2.;
float broad=.16;
vec3 qm=(q0+q1)*.5;vec3 m=normalize((g+g1)/R);
float face=dot(m,half_);float lit=pow(abs(face),110.)*1.25+pow(abs(face),26.)*.20+pow(abs(face),8.)*.035;
float deep=length(qm);float env=smoothstep(1.02,.55,deep);
vec2 at=vec2(qm.x*.30+qm.y*.03,qm.z*.55-qm.y*.62+floor(f0)*.137);
vec3 fi=textureLod(fibre,at*vec2(1.,3.),0.).rgb;
float silk=.16+2.1*fi.r*fi.r*fi.r+.55*fi.g+.35*fi.b*fi.b;
float edgeOn=pow(max(0.,1.-abs(dot(m,r))),4.);
vec3 pc=qm*R-coreAt;float dc=dot(pc,pc);float warm=ember*core/(.016+dc*9.)*.050;
float glow=lit*flash*silk*env*(thin*1.7+broad*.32);glow/=1.+glow*.42;
vec3 blue=vec3(.010,.075,1.)*glow+vec3(.04,.30,1.)*glow*glow*.50+vec3(.70,.85,1.)*glow*glow*glow*.12;
vec3 fire=vec3(1.,.50,.17)*warm*(.05+thin*1.1*silk*(.25+lit))+vec3(1.,.72,.42)*warm*warm*.35;
float haze=.030*cloud*(1.+.9*fi.b);
c+=keep*dt*(blue*3.4+fire*2.2+vec3(.05,.16,.62)*haze*(1.+2.2*pow(max(0.,dot(n,lamp)),1.5)));
c+=keep*dt*vec3(.20,.42,1.)*edgeOn*thin*env*flash*.26*silk*smoothstep(.02,.10,abs(df));
keep*=exp(-dt*(.34+glow*.55));
// Specks: small fractures that catch the light for a moment.
{vec3 s=qm*R*11.+seed.xyz;vec3 k=floor(s);vec3 h=fract(sin(vec3(dot(k,vec3(127.1,311.7,74.7)),dot(k,vec3(269.5,183.3,246.1)),dot(k,vec3(113.5,271.9,124.6))))*43758.5453);
if(h.x>.90){vec3 u=(k+.25+.5*h.yzx-seed.xyz)/11.-p;float along=dot(u,r);float away=length(u-r*along);if(along>dt*float(i)&&along<=dt*float(i+1)){
float glint=pow(abs(dot(normalize(h-.5),half_)),24.);c+=keep*mix(vec3(.5,.75,1.),vec3(.95,.97,1.),h.y)*exp(-pow(away/(.0026+.0032*h.z),2.))*(.10+5.*glint)*env*wake;}}}
q0=q1;f0=f1;g=g1;}
// The warm core, seen through the skin, with the four rays of the star.
{vec3 u=coreAt-p;float along=clamp(dot(u,r),0.,L);vec3 w=u-r*along;float d2=dot(w,w);
vec3 X=back*vec3(1.,0.,0.),Y=back*vec3(0.,1.,0.);float dx=abs(dot(w,X)),dy=abs(dot(w,Y));
float ray=exp(-dx*120.)*exp(-dy*8.5)+exp(-dy*120.)*exp(-dx*10.);
float k=exp(-along*.34);
c+=k*core*(vec3(1.,.93,.80)*(.00042/(d2+.00010))+vec3(1.,.80,.52)*ray*1.9+vec3(1.,.50,.17)*(.0030/(d2+.010)));}
// Out again at the far side, where most of the light is thrown back once more.
{vec3 t=refract(r,-ne,1.52);vec3 b=reflect(r,-ne);float c0=max(0.,dot(r,ne));float Fr=dot(t,t)<.5?1.:.043+.957*pow(1.-clamp(dot(t,ne),0.,1.),4.);
vec3 inner=vec3(0.);
if(Fr<.999){vec3 w=turn*t;inner+=min(room(w,.16),vec3(1.6))*(1.-Fr)*(1.-Fr)*.34;
vec3 hitAt=place+turn*(e+t*.28)*size;vec4 s=view*vec4(hitAt,1.);vec2 suv=s.xy/s.w*.5+.5;inner+=textureLod(behind,suv,1.).rgb*(1.-Fr)*.45;}
float a=.02,z=2.;for(int i=0;i<6;i++){float m=(a+z)*.5;if(skin(e+b*m)<0.)a=m;else z=m;}
{float f=skin(e+b*a),h=skin(e+b*z);if(h-f>1e-6)a-=f*(z-a)/(h-f);}
vec3 e2=e+b*a;vec3 n2=normal(e2);vec3 t2=refract(b,-n2,1.52);
float out2=dot(t2,t2)<.5?0.:1.-pow(1.-clamp(dot(t2,n2),0.,1.),3.);inner+=mix(vec3(.002,.008,.04),min(room(turn*t2,.30),vec3(1.2))*vec3(.62,.80,1.)*smoothstep(1.,.6,c0)*.30,out2)*Fr;
vec3 g2;vec3 qb=(e+b*a*.4)/R;float f=layer(qb,g2);float lit=pow(abs(dot(normalize(g2/R),half_)),9.)*(.25+1.5*texture(fibre,vec2(qb.x*.3,qb.z*1.6-qb.y*1.9)).r);
inner+=vec3(.012,.09,.95)*lit*Fr*flash*.34*smoothstep(1.,.5,length(qb))*(.3+smoothstep(-.3,.3,abs(fract(f*6.2)-.5)-.2));
c+=keep*inner*wake;}
// The rim gathers light like a lens.
float rim=pow(1.-nv,2.6);c+=vec3(.05,.17,.75)*rim*rim*(.05+.8*smoothstep(-.1,-.9,(turn*n).y))*flash*.8;
c+=vec3(.70,.84,1.)*pow(1.-nv,4.5)*max(0.,dot(turn*n,normalize(windowDir+vec3(-.1,.5,-.5))))*glare*.07;
c=c*(1.-F)+outer;
c*=wake;
vec4 s=view*vec4(place+turn*(p*size),1.);gl_FragDepth=clamp(s.z/s.w*.5+.5,0.,1.);
o=vec4(c*cover,cover);}`;

/** Threads of light and small clouds, painted once: red long silk, green finer silk, blue clouds. */
function weave(g) {
  const size = 512;
  const data = new Uint8Array(size * size * 4);
  const random = (() => {
    let s = 71;
    return () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9), ((s ^ (s >>> 13)) >>> 0) / 4294967296);
  })();
  const layerOf = (wide, high) => {
    const grid = Float32Array.from({ length: wide * high }, random);
    const at = (x, y) => grid[(((y % high) + high) % high) * wide + (((x % wide) + wide) % wide)];
    const ease = (t) => t * t * (3 - 2 * t);
    return (u, v) => {
      const [x, y] = [u * wide, v * high];
      const [i, j] = [Math.floor(x), Math.floor(y)];
      const [a, b] = [ease(x - i), ease(y - j)];
      return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b;
    };
  };
  const long = [layerOf(5, 48), layerOf(9, 110), layerOf(14, 230)];
  const fine = [layerOf(12, 180), layerOf(24, 256)];
  const soft = [layerOf(5, 7), layerOf(11, 13), layerOf(23, 29)];
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const [u, v] = [x / size, y / size];
    const bow = v + 0.03 * Math.sin(u * Math.PI * 2) + 0.012 * Math.sin(u * Math.PI * 6 + 1);
    const i = (y * size + x) * 4;
    data[i] = 255 * (0.5 * long[0](u, bow) + 0.32 * long[1](u, bow) + 0.18 * long[2](u, bow));
    data[i + 1] = 255 * (0.6 * fine[0](u, bow) + 0.4 * fine[1](u, bow)) ** 1.6;
    data[i + 2] = 255 * (0.5 * soft[0](u, v) + 0.3 * soft[1](u, v) + 0.2 * soft[2](u, v));
    data[i + 3] = 255;
  }
  return g.texture({ width: size, height: size, data, wrap: g.gl.REPEAT, mips: true });
}

export function createStone(g) {
  const { gl } = g;
  const draw = g.program("stone", VERTEX, FRAGMENT);
  const fibre = weave(g);
  return {
    fibre,
    draw(uniforms) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      draw.use({ ...uniforms, fibre });
      gl.bindVertexArray(g.blank);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.disable(gl.BLEND);
    },
  };
}
