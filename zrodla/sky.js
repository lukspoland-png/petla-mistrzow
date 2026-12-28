// Niebo: panorama z chmurami objetosciowymi (clouds.js), tarcza slonca, mgla przy horyzoncie + mapa otoczenia do odbic
import * as THREE from 'three';
import {G,GLSL_COMMON} from './core.js';
import {Clouds,PANO} from './clouds.js';
const FS=/* glsl */`
uniform sampler2D uPA,uPB; uniform float uPK,uGain; uniform vec2 uDA,uDB; varying vec3 vD; ${GLSL_COMMON} ${PANO}
vec4 cub(sampler2D t,vec2 uv){ vec2 s=vec2(textureSize(t,0)); vec2 p=uv*s-.5,f=fract(p),i=floor(p); vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f); vec2 w12=w1+w2; vec2 p0=(i-.5)/s,p12=(i+.5+w2/w12)/s,p3=(i+2.5)/s;
  vec4 c=textureLod(t,vec2(p12.x,p0.y),0.)*w12.x*w0.y+textureLod(t,vec2(p0.x,p12.y),0.)*w0.x*w12.y+textureLod(t,p12,0.)*w12.x*w12.y+textureLod(t,vec2(p3.x,p12.y),0.)*w3.x*w12.y+textureLod(t,vec2(p12.x,p3.y),0.)*w12.x*w3.y; float w=w12.x*w0.y+w0.x*w12.y+w12.x*w12.y+w3.x*w12.y+w12.x*w3.y; return max(c/w,vec4(0.)); }
#ifdef SUN
uniform float uSunDisk;
#endif
void main(){ vec3 d=normalize(vD); vec3 up=vec3(d.x,max(d.y,.0),d.z); vec3 ud=normalize(up+vec3(0.,.0001,0.)); vec2 uv=panoUV(drift(ud,uDA)),ub=panoUV(drift(ud,uDB));
  #ifdef CUBIC
  vec4 sk=mix(cub(uPA,uv),cub(uPB,ub),uPK);
  #else
  vec4 sk=mix(textureLod(uPA,uv,0.),textureLod(uPB,ub,0.),uPK);
  #endif
  vec3 c=sk.rgb*uGain;
  float s=max(dot(d,uSunDir),0.);
  if(uSunDisk>0.){ c+=pow(sk.a,1.5)*vec3(1.,.66,.32)*(smoothstep(.99975,.99995,s)*uSunDisk+pow(s,900.)*uSunDisk*.10+pow(s,120.)*uSunDisk*.012); }
  c=mix(c,uFogCol*1.02+(uFogSun-uFogCol)*pow(s,6.)*.85,(1.-smoothstep(-.02,.11,d.y))*uFogP.w);
  #ifdef ENV
  if(d.y<0.) c=mix(c*.35,uGround,smoothstep(0.,-.06,d.y)); c=min(c,vec3(14.));
  #endif
  gl_FragColor=vec4(c,1.); }`;
export class Sky{
  constructor(r,Q,mode){ this.cl=new Clouds(r,Q,mode);
    this.u={...this.cl.u,uGain:{value:1},uSunDisk:{value:0},uGround:{value:new THREE.Color()}};
    const mk=(def)=>new THREE.ShaderMaterial({uniforms:{...G,...this.u},defines:def,vertexShader:`varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*800.,1.); gl_Position=p.xyww; gl_Position.z*=.99999; }`,fragmentShader:(def.ENV?'uniform vec3 uGround;\n':'')+'uniform float uSunDisk;\n'+FS,side:THREE.BackSide,depthWrite:false,depthFunc:THREE.LessEqualDepth});
    const geo=new THREE.SphereGeometry(1,48,32);
    this.mesh=new THREE.Mesh(geo,mk(Q.lvl>1?{CUBIC:1}:{})); this.mesh.frustumCulled=false; this.mesh.renderOrder=1000; this.mesh.layers.enable(1); this.mesh.layers.enable(2);
    this.envMesh=new THREE.Mesh(geo,mk({ENV:1})); this.envMesh.frustumCulled=false; this.envScene=new THREE.Scene(); this.envScene.add(this.envMesh);
  }
  env(renderer){ const pm=new THREE.PMREMGenerator(renderer); const rt=pm.fromScene(this.envScene,0,.1,2000); pm.dispose(); if(this.rt)this.rt.dispose(); this.rt=rt; return rt.texture; }
}
