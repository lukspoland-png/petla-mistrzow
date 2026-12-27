// Niebo ze zdjec HDRI (CC0) z ruchem chmur + mapa otoczenia do odbic
import * as THREE from 'three';
import {G,tex,GLSL_COMMON} from './core.js';
const FS=/* glsl */`
uniform sampler2D uSky; uniform float uRot,uMode,uGain; varying vec3 vD; ${GLSL_COMMON}
vec3 dec(vec3 e){ vec3 x=pow(e,vec3(2.2)); return x/max(1.-x,.02); }
vec3 skyAt(vec3 d){
  float el=asin(clamp(d.y,-1.,1.))/1.5707963; float u=atan(d.z,d.x)/6.2831853+uRot;
  float v=clamp(el,.004,.998); float fade=smoothstep(.0,.25,el);
  // dwufazowy przeplyw: chmury powoli plyna i przeksztalcaja sie
  vec2 w=(texture2D(uNoise,vec2(u*3.,el*1.5)+uTime*.0006).rg-.5); vec2 fl=vec2(.012+.010*w.x,.012*w.y)*fade;
  float p=uTime*.022; float a=fract(p),b=fract(p+.5); float m=abs(a*2.-1.);
  vec2 dx=vec2(dFdx(d.x)+dFdx(d.z),dFdx(d.y))*.2, dy=vec2(dFdy(d.x)+dFdy(d.z),dFdy(d.y))*.2;
  vec3 A=textureGrad(uSky,vec2(u-fl.x*(a-.5),v-fl.y*(a-.5)),dx,dy).rgb, B=textureGrad(uSky,vec2(u-fl.x*(b-.5),v-fl.y*(b-.5)),dx,dy).rgb;
  return dec(mix(A,B,m));
}
vec3 grade(vec3 c,vec3 d){
  float l=dot(c,vec3(.25,.6,.15)); float s=max(dot(d,uSunDir),0.);
  if(uMode<.5){ // zlota godzina: glebsze chmury, ciepla poswiata przy sloncu
    c=mix(vec3(l),c,1.12); c*=mix(.62,1.25,smoothstep(.12,.75,l)); 
    float w=pow(s,3.); c*=mix(vec3(.86,.97,1.10),vec3(1.32,.92,.52),w); c+=vec3(1.,.42,.10)*pow(s,26.)*.5; 
    c*=mix(vec3(1.),vec3(1.25,1.02,.80),smoothstep(.45,1.2,l)*(1.-w));
  } else if(uMode<1.5){ c=vec3(l)*vec3(.80,.93,1.10); c*=mix(.40,1.05,smoothstep(.1,.6,l)); c*=.62+.25*smoothstep(.5,.0,d.y); }
  else if(uMode<2.5){ float q=smoothstep(.08,.75,l); vec3 g=mix(vec3(.010,.013,.030),vec3(.150,.105,.165),q); float hz=exp(-max(d.y,0.)*5.5); g+=vec3(.40,.19,.17)*hz*(.22+q*1.5)+vec3(.05,.10,.20)*q*exp(-max(d.y,0.)*2.)*(.5+.5*sin(atan(d.z,d.x)*2.+1.)); c=g; }
  else { c=mix(vec3(l),c,1.18); float w=pow(s,2.2); c*=mix(vec3(1.02,.80,.74),vec3(1.45,.86,.42),w); c*=mix(.62,1.15,smoothstep(.15,.7,l)); c+=vec3(1.,.36,.07)*pow(s,14.)*.55+vec3(.55,.20,.05)*exp(-max(d.y,0.)*7.)*(.35+.65*w); }
  return c*uGain;
}
#ifdef SUN
uniform float uSunDisk;
#endif
void main(){ vec3 d=normalize(vD); vec3 up=vec3(d.x,max(d.y,.0),d.z); vec3 c=grade(skyAt(normalize(up+vec3(0.,.0001,0.))),d);
  float s=max(dot(d,uSunDir),0.);
  if(uSunDisk>0.){ c+=vec3(1.,.66,.32)*(smoothstep(.99975,.99995,s)*uSunDisk+pow(s,900.)*uSunDisk*.10+pow(s,120.)*uSunDisk*.012); }
  c=mix(c,uFogCol*1.02+(uFogSun-uFogCol)*pow(s,6.)*.85,(1.-smoothstep(-.02,.11,d.y))*uFogP.w);
  #ifdef ENV
  if(d.y<0.) c=mix(c*.35,uGround,smoothstep(0.,-.06,d.y)); c=min(c,vec3(14.));
  #endif
  gl_FragColor=vec4(c,1.); }`;
export class Sky{
  constructor(){
    this.u={uSky:{value:null},uRot:{value:0},uMode:{value:0},uGain:{value:1},uSunDisk:{value:0},uGround:{value:new THREE.Color()}};
    const mk=(def)=>new THREE.ShaderMaterial({uniforms:{...G,...this.u},defines:def,vertexShader:`varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*800.,1.); gl_Position=p.xyww; gl_Position.z*=.99999; }`,fragmentShader:(def.ENV?'uniform vec3 uGround;\n':'')+'uniform float uSunDisk;\n'+FS,side:THREE.BackSide,depthWrite:false,depthFunc:THREE.LessEqualDepth});
    const geo=new THREE.SphereGeometry(1,48,32);
    this.mesh=new THREE.Mesh(geo,mk({})); this.mesh.frustumCulled=false; this.mesh.renderOrder=1000; this.mesh.layers.enable(1); this.mesh.layers.enable(2);
    this.envMesh=new THREE.Mesh(geo,mk({ENV:1})); this.envMesh.frustumCulled=false; this.envScene=new THREE.Scene(); this.envScene.add(this.envMesh);
  }
  async load(file,hi){ const t=await tex(file.replace('.webp',hi?'.webp':'_s.webp'),false,true,4); t.wrapT=THREE.ClampToEdgeWrapping; this.u.uSky.value=t; }
  env(renderer){ const pm=new THREE.PMREMGenerator(renderer); const rt=pm.fromScene(this.envScene,0,.1,2000); pm.dispose(); if(this.rt)this.rt.dispose(); this.rt=rt; return rt.texture; }
}
