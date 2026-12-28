// Wspolne: uniformy globalne, latanie materialow (cienie chmur, mgla, maska rozmycia), tekstury szumu
import * as THREE from 'three';
export const clamp=(x,a,b)=>x<a?a:x>b?b:x, lerp=(a,b,t)=>a+(b-a)*t, smooth=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);};
export const damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt));
export function rng(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}

export const CFG={lvl:1}; // poziom jakosci budowanej trasy
export const G={ // wspoldzielone obiekty uniformow
  uTime:{value:0}, uNoise:{value:null}, uSunDir:{value:new THREE.Vector3(0,1,0)}, uSunCol:{value:new THREE.Color()},
  uCloud:{value:new THREE.Vector4(1,0,0,0)}, // sila cieni chmur, sila plam swiatla, przesuniecie x,z
  uCov:{value:new THREE.Vector4(0,0,.4,.6)}, // przesuniecie pola chmur w metrach (wiatr), progi zachmurzenia
  uFogCol:{value:new THREE.Color()}, uFogSun:{value:new THREE.Color()}, uFogP:{value:new THREE.Vector4(.001,.02,0,0)}, // gestosc, zanik z wysokoscia, poziom, -
  uWet:{value:0}, uNight:{value:0}, uAmb:{value:new THREE.Color()}, uRefl:{value:null}, uRes:{value:new THREE.Vector2(1,1)}, uReflOn:{value:0},
  uLamp:{value:new THREE.Color()}, uRain:{value:0}, uProbe:{value:null}, uGlow:{value:new THREE.Vector2(0,0)}, uFire:{value:new THREE.Color(0,0,0)}, // neon pod autem gracza, plomien z wydechu
 
};

// jedno pole zachmurzenia dla chmur na niebie i dla ich cieni na torze
export const GLSL_COVER=/* glsl */`
float coverAt(vec2 p){ vec2 q=p+uCov.xy; float n=texture2D(uNoise,q/2600.).r*.60+texture2D(uNoise,q.yx/8300.+.31).r*.40; return smoothstep(uCov.z,uCov.w,n); }`;
export const GLSL_COMMON=/* glsl */`
uniform vec4 uCov; uniform float uTime; uniform sampler2D uNoise; uniform vec3 uSunDir; uniform vec4 uCloud; uniform vec3 uFogCol; uniform vec3 uFogSun; uniform vec4 uFogP; uniform float uWet; uniform float uNight; uniform float uRain;
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
${GLSL_COVER}
float cloudShadow(vec3 wp){
  if(uCloud.x<=0.) return 1.;
  vec2 dir=normalize(uSunDir.xz+vec2(1e-4)); vec2 p=wp.xz-uSunDir.xz/max(uSunDir.y,.12)*wp.y;
  vec2 q=vec2(dot(p,dir)*.42,dot(p,vec2(-dir.y,dir.x)));
  float big=1.-smoothstep(.18,.95,coverAt(p+uSunDir.xz/max(uSunDir.y,.12)*900.)); float cl=big;
  float dap=texture2D(uNoise,q/31.+uCloud.zw*2.).g*.62+texture2D(uNoise,q/11.3).b*.38;
  dap=smoothstep(.43,.60,dap+ (big-.5)*.45);
  float s=mix(1.,cl,uCloud.x); return s*mix(1.,dap,uCloud.y);
}
vec3 applyFog(vec3 c,vec3 wp,vec3 cam){
  vec3 v=wp-cam; float d=length(v); v/=d;
  float hy=max((wp.y+cam.y)*.5-uFogP.z,0.);
  float dens=uFogP.x*exp(-hy*uFogP.y);
  float f=1.-exp(-pow(d*dens,1.15));
  float s=max(dot(v,uSunDir),0.); vec3 fc=mix(uFogCol,uFogSun,pow(s,6.)*.85);
  return mix(c,fc,clamp(f,0.,1.));
}`;
const FRAG_WP=`vec3 wPos=cameraPosition+(-vViewPosition)*mat3(viewMatrix);`;

const chunkLights=THREE.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );','getDirectionalLightInfo( directionalLight, directLight ); directLight.color*=gCloud;');
// matowe powierzchnie: odbicie otoczenia i tak jest rozmyte, wiec wystarczy swiatlo rozproszone
const dullMaps=THREE.ShaderChunk.lights_fragment_maps.replace('getIBLRadiance( geometryViewDir, geometryNormal, material.roughness )','irradiance*RECIPROCAL_PI');
if(!dullMaps.includes('RECIPROCAL_PI')) console.error('three: zmienil sie chunk odbic');
if(!chunkLights.includes('gCloud')) console.error('three: zmienil sie chunk swiatel');

/** Dokleja do materialu Standard/Physical nasze efekty.
 * o.mask – 1 swiat (rozmywany), 0 auto gracza; o.pv/o.v – deklaracje i kod vertex; o.pf, o.map, o.nrm, o.rough, o.end – fragment; o.u – uniformy */
export function patch(mat,o={}){
  const mask=o.mask??1; mat.userData.mask={value:mask};
  mat.onBeforeCompile=(s)=>{
    Object.assign(s.uniforms,G,o.u||{},{uMask:mat.userData.mask});
    s.vertexShader=(o.pv||'')+'\n'+s.vertexShader;
    if(o.v0) s.vertexShader=s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n'+o.v0);
    if(o.v) s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+o.v);
    if(o.vn) s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n'+o.vn);
    if(o.vc) s.vertexShader=s.vertexShader.replace('void main() {',GLSL_COMMON+'\nvarying float vCl;\nvoid main() {').replace('#include <project_vertex>','#include <project_vertex>\n{ vec4 wv=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwv=instanceMatrix*wv;\n#endif\nvCl=cloudShadow((modelMatrix*wv).xyz); }');
    let f=s.fragmentShader;
    f=f.replace('void main() {',GLSL_COMMON+'\nuniform float uMask;\n'+(o.vc?'varying float vCl;\n':'')+(o.pf||'')+'\nvoid main() {\n'+FRAG_WP+(o.vc?'\nfloat gCloud=vCl;':'\nfloat gCloud=cloudShadow(wPos);'));
    f=f.replace('#include <lights_fragment_begin>',chunkLights);
    if(o.probe) f=f.replace('#include <envmap_physical_pars_fragment>','uniform samplerCube uProbe;\n'+THREE.ShaderChunk.envmap_physical_pars_fragment.replace('vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );','vec4 envMapColor = textureLod( uProbe, reflectVec, clamp(roughness*7.,0.,6.) );'));
    if(o.dull) f=f.replace('#include <lights_fragment_maps>',dullMaps);
    if(o.map) f=f.replace('#include <map_fragment>',(o.keepMap?'#include <map_fragment>\n':'')+o.map);
    if(o.rough) f=f.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+o.rough);
    if(o.nrm) f=f.replace('#include <normal_fragment_maps>',(o.keepNrm?'#include <normal_fragment_maps>\n':'')+o.nrm);
    if(o.emi) f=f.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+o.emi);
    if(o.lp) f=f.replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\n'+o.lp);
    if(o.ao) f=f.replace('#include <aomap_fragment>',o.ao);
    f=f.replace('#include <opaque_fragment>',(o.end||'')+'\noutgoingLight=applyFog(outgoingLight,wPos,cameraPosition);\n#include <opaque_fragment>\n'+(mat.transparent?'':'gl_FragColor.a=uMask;'));
    s.fragmentShader=f; mat.userData.shader=s;
  };
  const key=JSON.stringify([o.pv,o.v0,o.v,o.vn,o.pf,o.map,o.rough,o.nrm,o.emi,o.ao,o.lp,o.end,o.vc,o.dull,o.probe,mat.transparent,CFG.lvl]); mat.customProgramCacheKey=()=>key;
  if(mat.transparent){ mat.blending=THREE.CustomBlending; mat.blendSrc=THREE.SrcAlphaFactor; mat.blendDst=THREE.OneMinusSrcAlphaFactor; mat.blendSrcAlpha=THREE.ZeroFactor; mat.blendDstAlpha=THREE.OneFactor; }
  return mat;
}
/** ustawia mieszanie, ktore nie rusza maski w kanale alfa */
export function keepMask(m,add=false){ m.transparent=true; m.blending=THREE.CustomBlending; m.blendSrc=THREE.SrcAlphaFactor; m.blendDst=add?THREE.OneFactor:THREE.OneMinusSrcAlphaFactor; m.blendSrcAlpha=THREE.ZeroFactor; m.blendDstAlpha=THREE.OneFactor; return m; }

export function makeNoise(){ // 512: R – chmury fbm, G – sredni fbm, B – drobny, A – bialy
  const N=512,d=new Uint8Array(N*N*4),r=rng(7);
  const lat=(n)=>{const a=new Float32Array(n*n);for(let i=0;i<n*n;i++)a[i]=r();return a;};
  const samp=(a,n,x,y)=>{const fx=x*n,fy=y*n,ix=Math.floor(fx),iy=Math.floor(fy);let u=fx-ix,v=fy-iy;u=u*u*(3-2*u);v=v*v*(3-2*v);const q=(i,j)=>a[((iy+j)%n)*n+(ix+i)%n];return lerp(lerp(q(0,0),q(1,0),u),lerp(q(0,1),q(1,1),u),v);};
  const mk=(b,o)=>{const L=[];for(let k=0;k<o;k++)L.push([lat(b<<k),b<<k]);const out=new Float32Array(N*N);let mn=9,mx=-9;for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s=0,a=1;for(const[l,n]of L){s+=a*samp(l,n,x/N,y/N);a*=.5;}out[y*N+x]=s;if(s<mn)mn=s;if(s>mx)mx=s;}for(let i=0;i<out.length;i++)out[i]=(out[i]-mn)/(mx-mn);return out;};
  const A=mk(4,6),B=mk(8,5),C=mk(32,4);
  for(let i=0;i<N*N;i++){d[i*4]=A[i]*255;d[i*4+1]=B[i]*255;d[i*4+2]=C[i]*255;d[i*4+3]=r()*255;}
  const t=new THREE.DataTexture(d,N,N);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t;
}
export const TEXS={cv:[],file:new Set()}; // do zwalniania pamieci karty przy zmianie trasy lub jakosci
const TL=new THREE.TextureLoader(); const cache={};
export function tex(name,srgb=true,rep=true,aniso=8){ const k=name+srgb; if(cache[k])return cache[k]; const p=new Promise((ok,no)=>TL.load('assets/'+name,t=>{ if(srgb)t.colorSpace=THREE.SRGBColorSpace; if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping; t.anisotropy=aniso; TEXS.file.add(t); ok(t);},undefined,()=>no(new Error('Nie wczytano: '+name)))); cache[k]=p; return p; }
export function canvasTex(w,h,draw,o={}){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);if(o.srgb!==false)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=o.aniso??8;if(o.rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;TEXS.cv.push(t);return t;}
/** pasek siatki wzdluz toru: rows[i] = lista [x,y,z], uv(i,j) */
export function strip(rows,uvf,closed=true){
  const n=rows.length,m=rows[0].length,pos=new Float32Array((n+(closed?1:0))*m*3),uv=new Float32Array(pos.length/3*2),idx=[];const N=n+(closed?1:0);
  for(let i=0;i<N;i++)for(let j=0;j<m;j++){const p=rows[i%n][j],k=i*m+j;pos.set(p,k*3);const u=uvf(i,j);uv[k*2]=u[0];uv[k*2+1]=u[1];}
  for(let i=0;i<N-1;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+1,c=a+m,d=c+1;if(rows[i%n].skip)continue;idx.push(a,c,b,b,c,d);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  if(closed){const nn=g.attributes.normal;for(let j=0;j<m;j++){const a=j,b=(N-1)*m+j;const x=nn.getX(a)+nn.getX(b),y=nn.getY(a)+nn.getY(b),z=nn.getZ(a)+nn.getZ(b),l=Math.hypot(x,y,z)||1;nn.setXYZ(a,x/l,y/l,z/l);nn.setXYZ(b,x/l,y/l,z/l);}}
  return g;
}
