// Prawdziwe chmury objetosciowe: promien idzie przez trojwymiarowy szum, a wynik trafia kafelkami do panoramy nieba.
// Na klatke liczy sie tylko maly wycinek, wiec chmury 3D dzialaja tez na slabych kartach.
import * as THREE from 'three';
import {G,GLSL_COVER} from './core.js';
const VS='varying vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }';
const N3=64;
const NOISE=/* glsl */`uniform float uZ; varying vec2 vU;
vec3 h33(vec3 p,float n){ p=mod(p,n); p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
float worley(vec3 p,float n){ p*=n; vec3 i=floor(p),f=fract(p); float d=1.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ vec3 o=vec3(float(x),float(y),float(z)); vec3 r=o+h33(i+o,n)-f; d=min(d,dot(r,r)); } return 1.-sqrt(d); }
float perlin(vec3 p,float n){ p*=n; vec3 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.); 
#define GR(o) dot(h33(i+o,n)*2.-1.,f-o)
 return mix(mix(mix(GR(vec3(0.,0.,0.)),GR(vec3(1.,0.,0.)),u.x),mix(GR(vec3(0.,1.,0.)),GR(vec3(1.,1.,0.)),u.x),u.y),mix(mix(GR(vec3(0.,0.,1.)),GR(vec3(1.,0.,1.)),u.x),mix(GR(vec3(0.,1.,1.)),GR(vec3(1.,1.,1.)),u.x),u.y),u.z); }
void main(){ vec3 p=vec3(vU,uZ); float pf=0.,a=.5; for(int i=0;i<4;i++){ float n=4.*exp2(float(i)); pf+=a*perlin(p+float(i)*.13,n); a*=.5; } pf=clamp(pf*1.25+.5,0.,1.);
 float w1=worley(p,4.),w2=worley(p,8.),w3=worley(p,14.),w4=worley(p,22.); float wf=w1*.625+w2*.25+w3*.125; float pw=clamp((pf-(wf-1.)*-1.*.55+.0)/(1.-.55*(1.-wf)),0.,1.); pw=mix(pf,wf,.5)*.35+pw*.65; gl_FragColor=vec4(pw,w2*.625+w3*.25+w4*.125,w3*.6+w4*.4,pf); }`;
export const PANO=/* glsl */`
vec3 drift(vec3 d,vec2 o){ float y=max(d.y,.03); vec2 h=d.xz*1500./y+o; return normalize(vec3(h.x,1500.*d.y/y,h.y)); }
vec2 panoUV(vec3 d){ float e=asin(clamp(d.y,0.,1.))/1.5707963; return vec2(fract(atan(d.z,d.x)/6.2831853),pow(e,.625)); }`;
const SKY=/* glsl */`precision highp sampler3D; varying vec2 vU; uniform sampler3D t3; uniform sampler2D uNoise; uniform vec3 uSunDir; uniform vec4 uCov; uniform float uT;
uniform vec4 uL; /* podstawa, szczyt, gestosc, postrzepienie */ uniform vec3 uSC,uAT,uAB,uSkyK,uHz; uniform vec4 uAt; /* sila atmosfery, zamglenie, chmury pierzaste, przeswit przy sloncu */
${GLSL_COVER}
const float RP=6360e3; float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float shell(float mu,float h){ float b=RP*mu; return -b+sqrt(b*b+h*(2.*RP+h)); }
// pojedyncze rozproszenie Rayleigha i Mie z ozonem
vec3 atmo(vec3 d){ if(uAt.x<=0.) return vec3(0.); const vec3 bR=vec3(5.8e-6,13.5e-6,33.1e-6),bO=vec3(.65e-6,1.88e-6,.085e-6); float bM=4.0e-6*uAt.y; float mu=max(d.y,.004); float L=min(shell(mu,60e3),420e3); float od=0.,om=0.,oo=0.; vec3 sR=vec3(0.),sM=vec3(0.); float x0=0.; vec3 S=normalize(vec3(uSunDir.x,max(uSunDir.y,.035),uSunDir.z));
 for(int i=0;i<18;i++){ float x1=pow(float(i+1)/18.,2.)*L; float x=(x0+x1)*.5,dx=x1-x0; x0=x1; vec3 p=vec3(0.,RP,0.)+d*x; float h=length(p)-RP; float r=exp(-h/8e3)*dx,m=exp(-h/1.2e3)*dx,o=max(0.,1.-abs(h-25e3)/15e3)*dx; od+=r; om+=m; oo+=o;
  vec3 n=p/length(p); float ms=dot(n,S); float lr=0.,lm=0.,lo=0.; float Ls=min(-length(p)*ms+sqrt(max(0.,length(p)*length(p)*(ms*ms-1.)+(RP+60e3)*(RP+60e3))),900e3); for(int j=0;j<6;j++){ float a=pow((float(j)+.5)/6.,2.); float dd=(pow(float(j+1)/6.,2.)-pow(float(j)/6.,2.))*Ls; float hh=max(length(p+S*a*Ls)-RP,0.); lr+=exp(-hh/8e3)*dd; lm+=exp(-hh/1.2e3)*dd; lo+=max(0.,1.-abs(hh-25e3)/15e3)*dd; }
  vec3 T=exp(-(bR*(od+lr)+bM*1.1*(om+lm)+bO*(oo+lo))); sR+=T*r; sM+=T*m; }
 float c=dot(d,uSunDir); float pr=.0597*(1.+c*c); float g=.78; float pm=.0796*(1.-g*g)/pow(1.+g*g-2.*g*c,1.5); vec3 warm=mix(vec3(1.10,.93,1.02),vec3(1.),smoothstep(.0,.35,d.y)); vec3 L1=warm*(sR*bR*(pr+.045)+sM*bM*(pm+.010))*22.; return L1*uAt.x; }
float dens(vec3 p,float h,float cov,float det){ // plaska podstawa, kopulaste szczyty: im wyzej, tym wiekszy prog szumu
 float top=.35+.65*cov; float g=smoothstep(0.,.07,h)*(1.-smoothstep(top*.55,top,h)); vec3 w=vec3(uT*.0005,0.,uT*.0002); vec3 pv=p*vec3(1.,1.7,1.); float b=texture(t3,pv/3900.+w).r*.74+texture(t3,pv.zxy/1300.+w).r*.26; float th=mix(.78,.22,cov); float base=clamp((b-th)/(.86-th)*1.25,0.,1.)*g; base=clamp(base,0.,1.); if(base<=.001) return 0.;
 if(det>.5){ vec4 e=texture(t3,p/830.+vec3(0.,-uT*.0016,uT*.0008)); float er=mix(e.g,1.-e.g,smoothstep(.0,.22,h)*.0+0.); float ew=1.-er; base=clamp((base-ew*uL.w)/(1.-ew*uL.w),0.,1.); if(base>0.){ vec4 e2=texture(t3,p/230.+vec3(uT*.002)); base=clamp((base-(1.-e2.b)*uL.w*.42*(1.-base))/(1.-uL.w*.30),0.,1.); } }
 return smoothstep(0.,.62,base)*uL.z*1.5*mix(.55,1.2,h); }
float HG(float c,float g){ return .0796*(1.-g*g)/pow(1.+g*g-2.*g*c,1.5); }
void main(){ float e=pow(vU.y,1.6)*1.5707963,a=vU.x*6.2831853; vec3 d=vec3(cos(a)*cos(e),sin(e),sin(a)*cos(e)); vec3 sky=atmo(d)+uSkyK*(.55+.45*d.y);
 float c=dot(d,uSunDir); // cirrusy wysoko: cienka warstwa
 if(uAt.z>0.){ float t=shell(max(d.y,.01),8e3); vec2 q=d.xz*t; vec2 w=q/38e3+uCov.xy/60e3; float n=texture2D(uNoise,w*vec2(1.,2.6)+texture2D(uNoise,w*1.7).rg*.10).r*.6+texture2D(uNoise,w*vec2(3.1,9.)).g*.4; float k=smoothstep(.45,.85,n)*uAt.z*exp(-t/1.1e5); sky+=(uSC*(.05+.35*HG(c,.6))+uAT*.35)*k; }
 vec3 L=vec3(0.); float T=1.; float t0=shell(d.y,uL.x),t1=shell(d.y,uL.y); float far=62e3; float wd=0.,wt=0.;
 if(t0<far&&d.y>.0){ t1=min(t1,t0+mix(9e3,uL.y-uL.x,smoothstep(.0,.5,d.y))); t1=min(t1,far); float hole=1.; if(uAt.w>0.){ float cn=c+(texture2D(uNoise,vec2(vU.x*9.,vU.y*2.)).g-.5)*.055; hole=1.-smoothstep(.9985-uAt.w*.10,.9995-uAt.w*.020,cn); } 
  float dl=(t1-t0)/float(NS)*1.7,ds0=clamp(dl*.28,18.,120.); float rj=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); float dt=dl; float t=t0+dl*rj; int zero=0; bool in1=false; vec3 S=normalize(vec3(uSunDir.x,max(uSunDir.y,.20),uSunDir.z));
  float ph=mix(HG(c,.72),HG(c,-.12),.42)+.55*HG(c,.93)*smoothstep(.0,1.,1.); 
  for(int i=0;i<NS;i++){ if(T<.012) break; if(t>t1) break; vec3 p=d*t; float r=length(p+vec3(0.,RP,0.))-RP; float h=(r-uL.x)/(uL.y-uL.x)+.13*(texture2D(uNoise,(p.xz+uCov.xy)/1900.).g-.55); if(h>0.&&h<1.){ float cov=coverAt(p.xz)*hole; if(cov>.02){ p.y=r; float ds=dens(p,h,cov,in1?1.:0.); if(ds>1e-6&&!in1){ in1=true; zero=0; t=max(t0,t-dl*(.8+.2*rj)); dt=ds0; continue; } if(ds>1e-6){ zero=0; float od=0.; float st=(uL.y-uL.x)*.020; vec3 q=p; float lh=h; for(int j=0;j<NL;j++){ q+=S*st; lh=(q.y-uL.x)/(uL.y-uL.x); if(lh<1.) od+=dens(q,lh,coverAt(q.xz)*hole,j<3?1.:0.)*st; st*=2.05; }
     float pw=1.-exp(-ds*220.); float b=0.; float aa=1.,bb=1.,cc=1.; for(int k=0;k<3;k++){ b+=aa*exp(-od*bb)*mix(.0796,ph,cc); aa*=.55; bb*=.30; cc*=.45; } 
     float th=mix(.50,1.45,exp(-ds/uL.z*1.6)); vec3 S1=uSC*b*mix(1.,pw*1.35,.55*(1.-max(c,0.)))+uAT*th*(.20+.80*h)*(.35+.65*exp(-od*.25))+uAB*th*(1.-h)*.55; float tr=exp(-ds*dt); float ae=exp(-t/30e3); vec3 Sc=mix(sky+uHz,S1,ae); L+=T*(1.-tr)*Sc; T*=tr; } else if(in1&&++zero>5){ in1=false; dt=dl; } } else if(in1&&++zero>5){ in1=false; dt=dl; } } t+=dt; } }
 gl_FragColor=vec4(min(sky*T+L,vec3(40.)),T); }`;
export class Clouds{
  constructor(r,Q,mode){this.r=r;const c=mode.cl;this.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));this.quad=new THREE.Mesh(g);this.quad.frustumCulled=false;this.sc=new THREE.Scene();this.sc.add(this.quad);
    this.n3=new THREE.WebGL3DRenderTarget(N3,N3,N3,{depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,wrapS:THREE.RepeatWrapping,wrapT:THREE.RepeatWrapping});this.n3.texture.wrapR=THREE.RepeatWrapping;
    const nm=new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:NOISE,uniforms:{uZ:{value:0}},depthTest:false,depthWrite:false});for(let z=0;z<N3;z++){nm.uniforms.uZ.value=(z+.5)/N3;this.draw(nm,this.n3,z);}nm.dispose();
    const [w,h,ns,nl]=[[896,288,40,3],[1280,400,48,4],[2560,768,96,6],[4096,1152,140,6]][Q.lvl];this.w=w;this.h=h;this.rt=[0,1,2].map(()=>new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,wrapS:THREE.RepeatWrapping}));
    const v=a=>({value:new THREE.Vector3(...a)});this.mat=new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:SKY,defines:{NS:ns,NL:nl},depthTest:false,depthWrite:false,uniforms:{t3:{value:this.n3.texture},uNoise:G.uNoise,uSunDir:G.uSunDir,uCov:{value:G.uCov.value.clone()},uT:{value:0},uL:{value:new THREE.Vector4(...c.L)},uSC:v(c.sun),uAT:v(c.top),uAB:v(c.bot),uSkyK:v(c.sky),uHz:v(c.hz||[0,0,0]),uAt:{value:new THREE.Vector4(...c.at)}}});
    this.skip=Q.lvl<2?12:0;this.fr=0;this.bud=[.20,.25,.9,1.6][Q.lvl];this.nx=16;this.ny=8;this.i=0;this.off=[0,1,2].map(()=>new THREE.Vector2());this.u={uPA:{value:null},uPB:{value:null},uPK:{value:0},uDA:{value:new THREE.Vector2()},uDB:{value:new THREE.Vector2()}};this.set();}
  draw(m,rt,z=0){const r=this.r,o=r.getRenderTarget();this.quad.material=m;r.setRenderTarget(rt,z);r.render(this.sc,this.cam);r.setRenderTarget(o);}
  snap(){this.mat.uniforms.uCov.value.copy(G.uCov.value);this.mat.uniforms.uT.value=G.uTime.value;}
  tile(rt,i){const x=i%this.nx,y=Math.floor(i/this.nx),X=Math.round(x*rt.width/this.nx),Y=Math.round(y*rt.height/this.ny);rt.scissorTest=true;rt.scissor.set(X,Y,Math.round((x+1)*rt.width/this.nx)-X,Math.round((y+1)*rt.height/this.ny)-Y);const a=this.r.autoClear;this.r.autoClear=false;this.draw(this.mat,rt);this.r.autoClear=a;}
  /** na start: cale niebo w polowie rozdzielczosci; potem kafelki dorabiaja szczegoly. Wielkosc kafelka wynika ze zmierzonego czasu karty */
  async full(wait){this.snap();const s=new THREE.WebGLRenderTarget(this.w>>1,this.h>>1,{type:THREE.HalfFloatType,depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,wrapS:THREE.RepeatWrapping}),n=this.nx*this.ny;this.tile(s,0);await this.idle();const t0=performance.now();for(let i=0;i<n;i++){this.tile(s,i);if(i%4===3){await this.idle();if(wait)await wait(i/n);}}
    this.ms=(performance.now()-t0)*4;const cp=new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:'uniform sampler2D t; varying vec2 vU; void main(){ gl_FragColor=texture2D(t,vU); }',uniforms:{t:{value:s.texture}},depthTest:false,depthWrite:false});for(const rt of this.rt)this.draw(cp,rt);cp.dispose();s.dispose();
    const k=Math.min(3000,Math.max(96,this.ms/this.bud));this.ny=Math.max(6,Math.round(Math.sqrt(k*this.h/this.w*1.6)));this.nx=Math.ceil(k/this.ny);for(const o of this.off)o.set(this.mat.uniforms.uCov.value.x,this.mat.uniforms.uCov.value.y);this.set();}
  /** czeka, az karta skonczy: dlugie zadanie w jednym kawalku moze zawiesic sterownik */
  async idle(){const g=this.r.getContext(),f=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);g.flush();for(let i=0;f&&i<400&&g.clientWaitSync(f,0,0)===g.TIMEOUT_EXPIRED;i++)await new Promise(r=>setTimeout(r,3));if(f)g.deleteSync(f);}
  set(){this.u.uPA.value=this.rt[0].texture;this.u.uPB.value=this.rt[1].texture;}
  /** jeden kafelek na klatke; dwie gotowe panoramy przenikaja sie i plyna z wiatrem, trzecia powstaje */
  step(){const n=this.nx*this.ny,c=G.uCov.value;if(this.skip&&this.fr++%this.skip)return;if(this.i===0){this.snap();this.off[2].set(c.x,c.y);}this.tile(this.rt[2],this.i);this.i++;if(this.i>=n){this.i=0;this.rt.push(this.rt.shift());this.off.push(this.off.shift());this.set();}
    this.u.uPK.value=this.i/n;this.u.uDA.value.set(c.x-this.off[0].x,c.y-this.off[0].y);this.u.uDB.value.set(c.x-this.off[1].x,c.y-this.off[1].y);}
  dispose(){for(const x of this.rt)x.dispose();this.n3.dispose();this.mat.dispose();this.quad.geometry.dispose();}
}
