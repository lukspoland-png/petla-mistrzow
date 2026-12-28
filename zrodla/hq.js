// Dodatki dla jakosci Wysoka i Ultra: zacienienie zakamarkow i cienie kontaktowe (przestrzen ekranu),
// mgla objetosciowa ze snopami swiatla, wygladzanie czasowe (TAA), glebia ostrosci
import * as THREE from 'three';
import {G,GLSL_COMMON} from './core.js';
const REC=/* glsl */`uniform mat4 iP; vec3 vp(vec2 uv){ vec4 p=iP*vec4(vec3(uv,TL(d,uv).r)*2.-1.,1.); return p.xyz/p.w; } float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}`;
/** miekki polcien: szerokosc cienia rosnie z odlegloscia od przeszkody (PCSS); podmieniany w kodzie three.js */
let org=null;
export function installPCSS(Q){const C=THREE.ShaderChunk,k='shadowmap_pars_fragment';org??=C[k];C[k]=org;if(Q.lvl<2)return;const g=C[k].lastIndexOf('float getShadow( sampler2D shadowMap'),a=C[k].lastIndexOf('#else',g),b=C[k].indexOf('#if NUM_SUN_LIGHT_SHADOWS > 0',a);if(g<0||a<0||b<0){console.error('three: zmienil sie chunk cieni');return;}
  C[k]=C[k].slice(0,a)+/* glsl */`#else
    #define PCSS_B ${Q.lvl>2?14:8}
    #define PCSS_N ${Q.lvl>2?28:14}
    vec2 pcssV(int i,float n,float phi){ float r=sqrt((float(i)+.5)/n),t=float(i)*2.399963+phi; return vec2(cos(t),sin(t))*r; }
    float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ){ vec3 c=shadowCoord.xyz/shadowCoord.w; c.z+=shadowBias; if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.) return 1.;
      float pcssR=shadowRadius; float phi=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); float s=0.,n=0.; vec2 rs=vec2(1.1*pcssR);
      for(int i=0;i<PCSS_B;i++){ float z=textureLod(shadowMap,c.xy+pcssV(i,float(PCSS_B),phi)*rs,0.).r; if(z<c.z-.00012){ s+=z; n+=1.; } }
      if(n<.5) return 1.; float w=clamp((c.z-s/n)*450.*.040,.028,1.1)*pcssR; float l=0.; float bz=.00003+w*.0035;
      for(int i=0;i<PCSS_N;i++) l+=step(c.z-bz,textureLod(shadowMap,c.xy+pcssV(i,float(PCSS_N),phi+1.7)*max(w,.6/shadowMapSize.x),0.).r);
      l/=float(PCSS_N); vec2 e=smoothstep(vec2(.5),vec2(.44),abs(c.xy-.5)); return mix(1.,l,shadowIntensity*e.x*e.y); }
  #endif
  `+C[k].slice(b);}
export class HQ{
  constructor(M,pass){this.M=M;this.pass=pass;this.hal=[];for(let i=1;i<=16;i++){const h=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b);}return r;};this.hal.push([h(i,2)-.5,h(i,3)-.5]);}this.n=0;}
  setup(R,w,h,Q){this.dispose();this.Q=Q;this.w=w;this.h=h;const U=Q.lvl>2,H=THREE.HalfFloatType,L=THREE.LinearFilter,ld={depthBuffer:false,minFilter:L,magFilter:L};this.rt={ao:R(w/2,h/2,{...ld}),vol:R(w/(U?2:3),h/(U?2:3)),hdr:R(w,h),h0:R(w,h),h1:R(w,h)};if(U||Q.dof)this.rt.dof=R(w,h);
    const V2=()=>({value:new THREE.Vector2()}),M4=()=>({value:new THREE.Matrix4()}),T=()=>({value:null});const M=this.M;
    this.ao=M(/* glsl */`uniform sampler2D d; varying vec2 vU; uniform vec2 px; uniform mat4 mP; uniform vec3 sunV; uniform float sunK,fr; ${REC}
      void main(){ float z0=TL(d,vU).r; if(z0>=.99999){ gl_FragColor=vec4(1.); return; } vec3 P=vp(vU); float dist=-P.z; if(dist>140.){ gl_FragColor=vec4(1.); return; }
        vec3 r=vp(vU+vec2(px.x,0.))-P,l=P-vp(vU-vec2(px.x,0.)),t=vp(vU+vec2(0.,px.y))-P,b=P-vp(vU-vec2(0.,px.y)); vec3 dx=abs(r.z)<abs(l.z)?r:l,dy=abs(t.z)<abs(b.z)?t:b; vec3 N=normalize(cross(dx,dy)); 
        float R=min(1.5,dist*.30); vec2 ru=vec2(mP[0][0],mP[1][1])*.5*R/dist; ru*=min(1.,.16/max(ru.x,ru.y)); float ph=ign(gl_FragCoord.xy+fr*5.588)*6.2831853; float oc=0.;
        for(int i=0;i<NA;i++){ float k=(float(i)+.5)/float(NA); float a=float(i)*2.399963+ph; vec2 q=vU+vec2(cos(a),sin(a))*ru*mix(.06,1.,k); vec3 v=vp(q)-P; float dd=dot(v,v); float fa=clamp(1.-dd/(R*R),0.,1.); oc+=max(dot(v,N)/sqrt(dd+1e-6)-.10-.0012*dist,0.)*fa; }
        float ao=pow(clamp(1.-oc*2.1/float(NA),0.,1.),1.35); ao=mix(ao,1.,smoothstep(70.,140.,dist));
        // cien kontaktowy: krotki marsz po glebi w strone slonca
        float cs=1.; if(sunK>0.&&dist<45.&&dot(N,sunV)>.02){ float len=min(.85,.12+dist*.05); vec3 o=P+N*(.012+dist*.0022); float j=ign(gl_FragCoord.xy+fr*3.17); for(int i=0;i<NC;i++){ float s=(float(i)+j)/float(NC); vec3 S=o+sunV*len*s; vec4 c=mP*vec4(S,1.); vec2 q=c.xy/c.w*.5+.5; if(q.x<0.||q.x>1.||q.y<0.||q.y>1.) break; float zz=vp(q).z; float df=zz-S.z; if(df>.012+dist*.0015&&df<.34){ cs=mix(0.,1.,s*s); break; } } cs=mix(cs,1.,smoothstep(25.,45.,dist)); }
        gl_FragColor=vec4(ao,mix(1.,cs,sunK),1.-dist/140.,1.); }`,{d:T(),px:V2(),mP:M4(),iP:M4(),sunV:{value:new THREE.Vector3()},sunK:{value:0},fr:{value:0}},{NA:U?18:10,NC:U?14:8});
    this.vol=M(/* glsl */`uniform sampler2D d,sm; varying vec2 vU; uniform mat4 iVP,smM; uniform vec3 cam,uSunCol,hp,hd,hc; uniform vec4 vk; uniform float fr,smO; uniform vec4 lp[NLP]; uniform vec3 lc; ${GLSL_COMMON} float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      void main(){ vec4 p=iVP*vec4(vec3(vU,TL(d,vU).r)*2.-1.,1.); vec3 W=p.xyz/p.w; vec3 v=W-cam; float L=length(v); v/=L; L=min(L,vk.z); float j=ign(gl_FragCoord.xy+fr*5.588); vec3 S=vec3(0.); float c=dot(v,uSunDir); float g=.80; float ph=.0796*(1.-g*g)/pow(1.+g*g-2.*g*c,1.5)+.018; float x0=0.; float T=1.;
        for(int i=0;i<NV;i++){ float k=(float(i)+1.)/float(NV); float x1=k*k*L; float x=mix(x0,x1,j),dx=x1-x0; x0=x1; vec3 q=cam+v*x; float hh=max(q.y-uFogP.z,0.); float n=texture2D(uNoise,q.xz/83.+vec2(uTime*.011,q.y*.013)).g; float de=vk.x*exp(-hh*vk.y)*smoothstep(.15,.75,n+.12); float lit=0.;
          if(vk.w>0.){ lit=cloudShadow(q); if(smO>0.){ vec4 s=smM*vec4(q,1.); vec3 u=s.xyz/s.w; if(all(greaterThan(u,vec3(0.)))&&all(lessThan(u,vec3(1.)))) lit*=step(u.z-.0006,textureLod(sm,u.xy,0.).r); } }
          vec3 I=uSunCol*ph*lit*vk.w;
          if(hc.r>0.){ vec3 w=q-hp; float hd1=length(w); float ca=dot(w/hd1,hd); float hcn=smoothstep(.86,.985,ca)*(.5+.5*smoothstep(-.10,.02,-(w.y)/hd1+.0)); I+=hc*hcn/(1.+hd1*hd1*.018)*(.5+1.2*n); }
          for(int l=0;l<NLP;l++){ if(lp[l].w<=0.) break; vec3 w=q-lp[l].xyz; float dd=dot(w,w); float cn=smoothstep(.15,.9,-w.y/sqrt(dd+.01)); I+=lc*lp[l].w*(cn+.10)/(1.+dd*.030); }
          float a=1.-exp(-de*dx); S+=T*I*a; T*=1.-a; }
        gl_FragColor=vec4(S,T); }`,{...G,d:T(),sm:T(),iVP:M4(),smM:M4(),cam:{value:new THREE.Vector3()},hp:{value:new THREE.Vector3()},hd:{value:new THREE.Vector3()},hc:{value:new THREE.Vector3()},vk:{value:new THREE.Vector4()},fr:{value:0},smO:{value:0},lp:{value:Array.from({length:6},()=>new THREE.Vector4())},lc:{value:new THREE.Vector3()}},{NV:U?30:16,NLP:6});
    this.cmp=M(/* glsl */`uniform sampler2D t,d,ao,vol; varying vec2 vU; uniform vec2 pa,pv; uniform float aoK; float lz(vec2 u){ float z=TL(d,u).r; return 1./max(1.-z,1e-6); }
      void main(){ vec4 c=TL(t,vU); vec3 a=vec3(0.); float w=0.; float z0=clamp((1.-TL(ao,vU).b),0.,1.); for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){ vec3 s=TL(ao,vU+vec2(float(i),float(j))*pa*1.15).rgb; float k=exp(-abs(1.-s.b-z0)*140.*.9); a+=s*k; w+=k; } a/=max(w,1e-4);
        vec3 V=vec3(0.); float VT=0.; for(int i=0;i<4;i++){ vec4 s=TL(vol,vU+(vec2(float(i&1),float(i>>1))-.5)*pv*1.3); V+=s.rgb; VT+=s.a; } V*=.25; VT*=.25;
        float l=dot(c.rgb,vec3(.3,.59,.11)); float dir=smoothstep(.25,1.6,l); float k=mix(1.,a.r,aoK*mix(1.,.45,dir)); vec3 tint=mix(vec3(1.),c.rgb/max(l,.02)*.35+.65,.5*(1.-k)); c.rgb*=mix(vec3(k),vec3(k)*tint,.8)*mix(1.,mix(.42,1.,a.g),smoothstep(.02,.30,l)); 
        gl_FragColor=vec4(c.rgb*mix(1.,VT,.65)+V,c.a); }`,{t:T(),d:T(),ao:T(),vol:T(),pa:V2(),pv:V2(),aoK:{value:.9}});
    this.taa=M(/* glsl */`uniform sampler2D t,h,d; varying vec2 vU; uniform mat4 iVP,pVP; uniform vec2 px,jit; uniform float rst; 
      vec3 Y(vec3 c){ return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0.,-.5)),dot(c,vec3(-.25,.5,-.25))); } vec3 iY(vec3 c){ float q=c.x-c.z; return vec3(q+c.y,c.x+c.z,q-c.y); } vec3 tm(vec3 c){ return c/(1.+max(c.r,max(c.g,c.b))); } vec3 itm(vec3 c){ return c/max(1.-max(c.r,max(c.g,c.b)),.004); }
      vec3 cr(vec2 uv){ vec2 s=1./px,p=uv*s-.5,f=fract(p),i=floor(p); vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2; vec2 p0=(i-.5)*px,q=(i+.5+w2/w12)*px,p3=(i+2.5)*px; vec4 c=vec4(TL(h,vec2(q.x,p0.y)).rgb,1.)*w12.x*w0.y+vec4(TL(h,vec2(p0.x,q.y)).rgb,1.)*w0.x*w12.y+vec4(TL(h,q).rgb,1.)*w12.x*w12.y+vec4(TL(h,vec2(p3.x,q.y)).rgb,1.)*w3.x*w12.y+vec4(TL(h,vec2(q.x,p3.y)).rgb,1.)*w12.x*w3.y; return max(c.rgb/c.a,0.); }
      void main(){ vec4 c0=TL(t,vU); float zc=1.; vec2 zo=vec2(0.); vec3 m1=vec3(0.),m2=vec3(0.); for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){ vec2 o=vec2(float(i),float(j))*px; vec3 s=Y(tm(TL(t,vU+o).rgb)); m1+=s; m2+=s*s; float z=TL(d,vU+o).r; if(z<zc){ zc=z; zo=o; } } m1/=9.; vec3 sg=sqrt(max(m2/9.-m1*m1,0.));
        vec4 p=iVP*vec4(vec3(vU,zc)*2.-1.,1.); p/=p.w; vec4 q=pVP*p; vec2 pu=q.xy/q.w*.5+.5; float a=c0.a; if(a<.05) pu=vU; vec3 c=Y(tm(c0.rgb)); if(rst>.5||pu.x<0.||pu.x>1.||pu.y<0.||pu.y>1.){ gl_FragColor=c0; return; }
        vec3 hh=Y(tm(cr(pu))); float gm=a<.5?.75:1.15; vec3 e=sg*gm+1e-4; vec3 dv=hh-m1; vec3 u=abs(dv/e); float mx=max(u.x,max(u.y,u.z)); if(mx>1.) hh=m1+dv/mx; float mv=length((pu-vU)/px); float k=a<.5?.22:mix(.085,.16,clamp(mv*.03,0.,1.)); gl_FragColor=vec4(itm(iY(mix(hh,c,k))),c0.a); }`,{t:T(),h:T(),d:T(),iVP:M4(),pVP:M4(),px:V2(),jit:V2(),rst:{value:1}});
    this.dofM=M(/* glsl */`uniform sampler2D t,d; varying vec2 vU; uniform mat4 iP; uniform vec2 px; uniform float fz,ap,asp,mxr,nearK; float vz(vec2 u){ vec4 p=iP*vec4(vec3(u,TL(d,u).r)*2.-1.,1.); return -p.z/p.w; } float coc(float z){ float c=(1./fz-1./z)*ap; if(c<0.) c*=nearK; return clamp(c,-mxr,mxr); }
      void main(){ vec4 c0=TL(t,vU); float z0=vz(vU),r0=coc(z0); vec3 a=min(c0.rgb,vec3(40.)); float w=1.; float ph=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831; for(int i=0;i<ND;i++){ float k=sqrt((float(i)+.5)/float(ND)); float an=float(i)*2.399963+ph; float R=mxr*k; vec2 u=vU+vec2(cos(an)/asp,sin(an))*R; float z=vz(u); float r=abs(coc(z)); if(z>z0) r=min(r,abs(r0)*1.6); float m=smoothstep(R-.0014,R+.0004,r); vec3 s=min(TL(t,u).rgb,vec3(40.)); m*=1.+min(dot(s,vec3(.33)),12.)*.35*smoothstep(.002,.008,r); a+=s*m; w+=m; } gl_FragColor=vec4(a/w,c0.a); }`,{t:T(),d:T(),iP:M4(),px:V2(),fz:{value:5},ap:{value:0},asp:{value:1},mxr:{value:.012},nearK:{value:1}},{ND:U?56:30});
    this.rst=true;}
  jitter(cam){this.n=(this.n+1)%16;const j=this.hal[this.n];this.jx=j[0]/this.w;this.jy=j[1]/this.h;const e=cam.projectionMatrix.elements;e[8]+=this.jx*2;e[9]+=this.jy*2;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();}
  unjitter(cam){const e=cam.projectionMatrix.elements;e[8]-=this.jx*2;e[9]-=this.jy*2;}
  /** o: {iVP,pVP,cut,sunDir,sunK,vk,sm,smM,hp,hd,hc,lamps,lc,dof} -> tekstura HDR */
  run(main,cam,o){const rt=this.rt,w=this.w,h=this.h,iP=cam.projectionMatrixInverse,D=main.depthTexture;this.fr=((this.fr||0)+1)%64;let u=this.ao.uniforms;u.d.value=D;u.px.value.set(1/w,1/h);u.mP.value.copy(cam.projectionMatrix);u.iP.value.copy(iP);u.sunV.value.copy(o.sunDir).transformDirection(cam.matrixWorldInverse);u.sunK.value=o.sunK;u.fr.value=this.fr;this.pass(this.ao,rt.ao);
    u=this.vol.uniforms;u.d.value=D;u.iVP.value.copy(o.iVP);u.cam.value.setFromMatrixPosition(cam.matrixWorld);u.vk.value.set(...o.vk);u.sm.value=o.sm||G.uNoise.value;u.smO.value=o.sm?1:0;if(o.smM)u.smM.value.copy(o.smM);u.hc.value.set(0,0,0);if(o.hc){u.hc.value.set(...o.hc);u.hp.value.copy(o.hp);u.hd.value.copy(o.hd);}u.lc.value.set(...(o.lc||[0,0,0]));u.lp.value.forEach((v,i)=>{const l=o.lamps?.[i];l?v.set(l[0],l[1],l[2],l[3]):v.set(0,0,0,0);});u.fr.value=this.fr;this.pass(this.vol,rt.vol);
    u=this.cmp.uniforms;u.t.value=main.texture;u.d.value=D;u.ao.value=rt.ao.texture;u.vol.value=rt.vol.texture;u.pa.value.set(1/rt.ao.width,1/rt.ao.height);u.pv.value.set(1/rt.vol.width,1/rt.vol.height);this.pass(this.cmp,rt.hdr);
    u=this.taa.uniforms;u.t.value=rt.hdr.texture;u.h.value=rt.h0.texture;u.d.value=D;u.iVP.value.copy(o.iVP);u.pVP.value.copy(o.pVP);u.px.value.set(1/w,1/h);u.rst.value=this.rst||o.cut?1:0;this.rst=false;this.pass(this.taa,rt.h1);const x=rt.h0;rt.h0=rt.h1;rt.h1=x;let out=rt.h0;
    if(o.dof&&rt.dof){u=this.dofM.uniforms;u.t.value=out.texture;u.d.value=D;u.iP.value.copy(iP);u.px.value.set(1/w,1/h);u.asp.value=w/h;u.fz.value=o.dof.f;u.ap.value=o.dof.a;u.mxr.value=o.dof.m;u.nearK.value=o.dof.n??1;this.pass(this.dofM,rt.dof);out=rt.dof;}
    return out.texture;}
  dispose(){for(const k in this.rt||{})this.rt[k].dispose();for(const m of[this.ao,this.vol,this.cmp,this.taa,this.dofM])m?.dispose();this.rt=null;}
}
