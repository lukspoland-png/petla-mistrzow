// Lancuch filmowy: rozmycie ruchu z glebi, poswiata, promienie slonca, flara, tonacja, wyostrzanie
import * as THREE from 'three';
import {G} from './core.js';
const VS='varying vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }';
export class Post{
  constructor(r){this.r=r;this.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));this.quad=new THREE.Mesh(g);this.quad.frustumCulled=false;this.sc=new THREE.Scene();this.sc.add(this.quad);
    const M=(fs,u,d={})=>new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:'#define TL(s,u) textureLod(s,u,0.)\n'+fs,uniforms:u,defines:d,depthTest:false,depthWrite:false});this.M=M;
    this.mb=null;this.u={t:{value:null},d:{value:null},iVP:{value:new THREE.Matrix4()},pVP:{value:new THREE.Matrix4()},str:{value:1},px:{value:new THREE.Vector2()},edge:{value:0},ctr:{value:new THREE.Vector2(.5,.5)}};
    this.pre=M(`uniform sampler2D t; uniform vec2 px; uniform float th; varying vec2 vU; vec3 s(vec2 o){vec3 c=min(TL(t,vU+o*px).rgb,vec3(24.)); float l=max(c.r,max(c.g,c.b)); return c*smoothstep(th*.6,th*1.8,l)/(1.+l*.08);} void main(){ gl_FragColor=vec4((s(vec2(-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.)))*.25,1.); }`,{t:{value:null},px:{value:new THREE.Vector2()},th:{value:1}});
    this.dn=M(`uniform sampler2D t; uniform vec2 px; varying vec2 vU; void main(){ vec3 c=TL(t,vU).rgb*4.; c+=TL(t,vU+px).rgb+TL(t,vU-px).rgb+TL(t,vU+vec2(px.x,-px.y)).rgb+TL(t,vU-vec2(px.x,-px.y)).rgb; gl_FragColor=vec4(c/8.,1.); }`,{t:{value:null},px:{value:new THREE.Vector2()}});
    this.up=M(`uniform sampler2D t,b; uniform vec2 px; uniform float w; varying vec2 vU; void main(){ vec3 c=vec3(0.); c+=TL(t,vU+vec2(-px.x*2.,0.)).rgb+TL(t,vU+vec2(px.x*2.,0.)).rgb+TL(t,vU+vec2(0.,px.y*2.)).rgb+TL(t,vU-vec2(0.,px.y*2.)).rgb; c+=2.*(TL(t,vU+px).rgb+TL(t,vU-px).rgb+TL(t,vU+vec2(px.x,-px.y)).rgb+TL(t,vU-vec2(px.x,-px.y)).rgb); gl_FragColor=vec4(TL(b,vU).rgb+c/12.*w,1.); }`,{t:{value:null},b:{value:null},px:{value:new THREE.Vector2()},w:{value:1}});
    this.ray=M(`uniform sampler2D t,d; uniform vec2 sun; uniform float asp; varying vec2 vU; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} void main(){ vec2 dl=(sun-vU)/22.; vec2 ip=mod(floor(gl_FragCoord.xy),4.); float bn=mod(ip.x*5.+ip.y*7.+floor(ip.x*.5)*2.,16.)/16.; vec2 p=vU+dl*bn; vec3 a=vec3(0.); float w=1.; for(int i=0;i<20;i++){ vec2 q=clamp(p,0.,1.); float z=TL(d,q).r; vec3 c=min(TL(t,q).rgb,vec3(3.)); vec2 e=(q-sun)*vec2(asp,1.); a+=c*step(.99999,z)*smoothstep(.75,.0,length(e))*w; w*=.955; p+=dl; } gl_FragColor=vec4(a/20.,1.); }`,{t:{value:null},d:{value:null},sun:{value:new THREE.Vector2()},asp:{value:1}});
    this.rb=M(`uniform sampler2D t; uniform vec2 px; varying vec2 vU; void main(){ vec3 c=vec3(0.); for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++) c+=TL(t,vU+(vec2(float(i),float(j))+.5)*px).rgb; gl_FragColor=vec4(c/16.,1.); }`,{t:{value:null},px:{value:new THREE.Vector2()}});
    this.fin=M(/* glsl */`uniform sampler2D t,bl,ry,uNoise,dz; uniform float exp0,blS,ryS,uTime,sat,con,vig,asp,flS,drp,hit,fade,spd,dcut; uniform vec2 sun; uniform vec3 lift,gain,sunC; varying vec2 vU;
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
      vec2 dropl(vec2 uv,out float m){ m=0.; vec2 o=vec2(0.); for(int k=0;k<2;k++){ float sc=k==0?11.:23.; vec2 q=uv*vec2(asp,1.)*sc; q+= (uv-.5)*0.; vec2 i=floor(q); float r=h(i+float(k)*7.); float t=uTime*(.25+r*.3)+r*13.; float ft=fract(t); vec2 f=fract(q)-.5-(vec2(h(i+floor(t)),h(i+3.+floor(t)))-.5)*.6; float R=(.10+.20*r)*smoothstep(1.,.75,ft)*smoothstep(0.,.04,ft); float d=length(f*vec2(1.,.85)); float a=smoothstep(R,R*.6,d)*step(.55,r); o+=f*a*.10; m=max(m,a);} return o; }
      void main(){ vec2 uv=vU; float dm=0.; if(drp>.01&&TL(dz,uv).r>dcut){ vec2 o=dropl(uv,dm); uv-=o*drp; }
        vec2 c0=(uv-.5); float r2=dot(c0,c0); vec2 ca=c0*r2*.0035*(1.+spd*1.6); if(dcut>0.&&TL(dz,uv).r<dcut)ca=vec2(0.); vec4 b0=TL(t,uv); vec3 c=vec3(TL(t,uv+ca).r,b0.g,TL(t,uv-ca).b);
        c+=TL(bl,uv).rgb*blS; c+=TL(ry,uv).rgb*ryS*vec3(1.,.80,.55);
        float fv=0.; if(flS>.001){ for(int i=0;i<8;i++){ float a=float(i)*2.4,r=.002+.0022*float(i); vec2 q=sun+vec2(cos(a)/asp,sin(a))*r; fv+=(q.x<0.||q.x>1.||q.y<0.||q.y>1.)?.5:step(.99999,TL(dz,q).r); } fv/=8.; }
        if(flS*fv>.001){ vec2 a=vec2(asp,1.); vec2 p=(uv-.5)*a,s=(sun-.5)*a; vec3 f=vec3(0.); float ds=length(p-s); f+=sunC*.22*exp(-ds*3.2); f+=sunC*.35*exp(-abs(p.y-s.y)*110.)*exp(-abs(p.x-s.x)*3.2)*.45;
          float an=atan(p.y-s.y,p.x-s.x); f+=sunC*.11*exp(-ds*8.)*pow(abs(sin(an*5.+.3)),40.)*3.; f+=sunC*.05*exp(-ds*6.)*pow(abs(sin(an*13.+1.)),30.)*2.; vec2 g1=p+s*.45,g2=p+s*.9,g3=p-s*.35,g4=p+s*1.5; f+=vec3(.9,.35,.15)*.05*smoothstep(.10,.085,length(g1))*(.4+length(g1)*6.); f+=vec3(.2,.55,.35)*.035*smoothstep(.17,.15,length(g2)); f+=vec3(.35,.4,.9)*.045*smoothstep(.045,.03,length(g3)); f+=vec3(.9,.6,.3)*.03*smoothstep(.26,.22,length(g4))*smoothstep(.12,.24,length(g4)); c+=f*flS*fv; }
        c*=exp0; c*=1.-vig*smoothstep(.10,.62,r2*1.35); c=aces(c);
        c=pow(c,vec3(1./2.2)); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,sat); c=(c-.5)*con+.5; c=c*gain+lift*(1.-c)*(1.-l); c+=(h(gl_FragCoord.xy+fract(uTime)*91.)-.5)*.016; c=mix(c,vec3(.6,.05,.02),hit*r2*1.2); c*=fade; gl_FragColor=vec4(clamp(c,0.,1.),dot(clamp(c,0.,1.),vec3(.3,.59,.11))); }`,
      {t:{value:null},bl:{value:null},ry:{value:null},dz:{value:null},uNoise:G.uNoise,exp0:{value:1},blS:{value:.05},ryS:{value:0},uTime:G.uTime,sat:{value:1},con:{value:1.05},vig:{value:.35},asp:{value:1},flS:{value:0},drp:{value:0},dcut:{value:0},hit:{value:0},fade:{value:1},spd:{value:0},sun:{value:new THREE.Vector2()},lift:{value:new THREE.Vector3()},gain:{value:new THREE.Vector3(1,1,1)},sunC:{value:new THREE.Vector3(1,.7,.4)}});
    this.out=M(/* glsl */`uniform sampler2D t; uniform vec2 px; uniform float shp; varying vec2 vU; void main(){ vec4 m=TL(t,vU); 
      #ifdef FXAA
      float nw=TL(t,vU+vec2(-1.,1.)*px).a,ne=TL(t,vU+px).a,sw=TL(t,vU-px).a,se=TL(t,vU+vec2(1.,-1.)*px).a; float mn=min(m.a,min(min(nw,ne),min(sw,se))),mx=max(m.a,max(max(nw,ne),max(sw,se)));
      if(mx-mn>max(.05,mx*.12)){ vec2 d=vec2(-((nw+ne)-(sw+se)),((nw+sw)-(ne+se))); d=vec2(d.x,d.y); float rd=max((nw+ne+sw+se)*.03125,.0078); float k=1./(min(abs(d.x),abs(d.y))+rd); d=clamp(d*k,-6.,6.)*px; vec3 A=.5*(TL(t,vU-d*.1667).rgb+TL(t,vU+d*.1667).rgb); vec3 B=A*.5+.25*(TL(t,vU-d*.5).rgb+TL(t,vU+d*.5).rgb); float lb=dot(B,vec3(.3,.59,.11)); m.rgb=(lb<mn||lb>mx)?A:B; }
      #endif
      vec3 n=TL(t,vU+vec2(0.,px.y)).rgb,s=TL(t,vU-vec2(0.,px.y)).rgb,e=TL(t,vU+vec2(px.x,0.)).rgb,w=TL(t,vU-vec2(px.x,0.)).rgb; vec3 lo=min(m.rgb,min(min(n,s),min(e,w))),hi=max(m.rgb,max(max(n,s),max(e,w))); vec3 am=sqrt(clamp(min(lo,1.-hi)/max(hi,.001),0.,1.)); vec3 W=-am*shp; gl_FragColor=vec4(clamp((m.rgb+(n+s+e+w)*W)/(1.+4.*W),0.,1.),1.); }`,{t:{value:null},px:{value:new THREE.Vector2()},shp:{value:.12}},{FXAA:1});
    this.rt={};this.pVP=new THREE.Matrix4();this.first=true;
  }
  setup(w,h,Q){ // w,h – rozdzielczosc wewnetrzna
    this.dispose();const H=THREE.HalfFloatType,o={type:H,depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter};const R=(a,b,x=o)=>new THREE.WebGLRenderTarget(Math.max(2,Math.round(a)),Math.max(2,Math.round(b)),x);
    const main=R(w,h,{type:H,samples:Q.msaa,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});main.depthTexture=new THREE.DepthTexture(main.width,main.height,THREE.UnsignedIntType);main.depthTexture.format=THREE.DepthFormat;this.rt.main=main;this.rt.mb=R(w,h);this.rt.ldr=R(w,h,{depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});
    this.b=[];this.c=[];let a=w/2,b=h/2;const n=Q.lvl===0?4:5;for(let i=0;i<n;i++){this.b.push(R(a,b));if(i<n-1)this.c.push(R(a,b));a/=2;b/=2;}
    if(Q.rays){this.rt.ray=R(w/4,h/4);this.rt.ray2=R(w/4,h/4);}this.w=main.width;this.h=main.height;this.Q=Q;
    this.mb?.dispose();this.mb=this.M(/* glsl */`uniform sampler2D t,d; uniform mat4 iVP,pVP; uniform float str,edge; uniform vec2 px,ctr; varying vec2 vU; float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      void main(){ vec4 c=TL(t,vU); float z=TL(d,vU).r; vec4 p=iVP*vec4(vec3(vU,z)*2.-1.,1.); p/=p.w; vec4 q=pVP*p; vec2 o=q.xy/q.w*.5+.5; vec2 v=(vU-o)*str; float r=length((vU-ctr)*vec2(1.,.8)); v+=(vU-ctr)*edge*smoothstep(.30,.85,r); 
        float l=length(v); float mx=.075; if(l>mx)v*=mx/l; v*=c.a; if(l*c.a<px.x*.7){gl_FragColor=vec4(min(c.rgb,vec3(30.)),c.a);return;} float j=h(gl_FragCoord.xy)-.5; vec3 a=min(c.rgb,vec3(30.)); float w=1.; for(int i=0;i<N;i++){ float f=(float(i)+.5+j)/float(N)-.5; vec4 s=TL(t,clamp(vU+v*f,0.,1.)); float k=mix(.02,1.,smoothstep(.0,.6,s.a)); a+=min(s.rgb,vec3(12.))*k; w+=k; } gl_FragColor=vec4(a/w,c.a); }`,this.u,{N:Q.mb});
    this.first=true;
  }
  dispose(){for(const k in this.rt)this.rt[k]?.dispose();for(const x of[...(this.b||[]),...(this.c||[])])x.dispose();this.rt={};}
  pass(m,t){this.quad.material=m;this.r.setRenderTarget(t);this.r.render(this.sc,this.cam);}
  render(cam,o){const r=this.r,rt=this.rt,w=this.w,h=this.h;
    const VP=new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);if(this.first||o.cut){this.pVP.copy(VP);this.first=false;}
    const u=this.u;u.t.value=rt.main.texture;u.d.value=rt.main.depthTexture;u.iVP.value.copy(VP).invert();u.pVP.value.copy(this.pVP);u.str.value=o.shutter;u.edge.value=o.edge;u.px.value.set(1/w,1/h);u.ctr.value.set(.5,o.cy??.5);this.pass(this.mb,rt.mb);this.pVP.copy(VP);
    const P=this.pre.uniforms;P.t.value=rt.mb.texture;P.px.value.set(1/w,1/h);P.th.value=o.th;this.pass(this.pre,this.b[0]);
    for(let i=1;i<this.b.length;i++){const s=this.b[i-1];this.dn.uniforms.t.value=s.texture;this.dn.uniforms.px.value.set(1/s.width,1/s.height);this.pass(this.dn,this.b[i]);}
    let last=this.b[this.b.length-1];for(let i=this.b.length-2;i>=0;i--){const U=this.up.uniforms;U.t.value=last.texture;U.b.value=this.b[i].texture;U.px.value.set(.5/last.width,.5/last.height);U.w.value=1.1;this.pass(this.up,this.c[i]);last=this.c[i];}
    const F=this.fin.uniforms;F.ryS.value=0;if(rt.ray&&o.sun&&o.rays>0){const R=this.ray.uniforms;R.t.value=rt.main.texture;R.d.value=rt.main.depthTexture;R.sun.value.copy(o.sun);R.asp.value=w/h;this.pass(this.ray,rt.ray);this.rb.uniforms.t.value=rt.ray.texture;this.rb.uniforms.px.value.set(1/rt.ray.width,1/rt.ray.height);this.pass(this.rb,rt.ray2);F.ry.value=rt.ray2.texture;F.ryS.value=o.rays;}else F.ry.value=this.b[0].texture;
    F.t.value=rt.mb.texture;F.dz.value=rt.main.depthTexture;F.bl.value=last.texture;F.asp.value=w/h;F.flS.value=o.flare;if(o.sun)F.sun.value.copy(o.sun);for(const k of['exp0','blS','sat','con','vig','drp','hit','fade','spd','dcut'])if(o[k]!==undefined)F[k].value=o[k];if(o.lift)F.lift.value.set(...o.lift);if(o.gain)F.gain.value.set(...o.gain);this.pass(this.fin,rt.ldr);
    this.out.uniforms.t.value=rt.ldr.texture;this.out.uniforms.px.value.set(1/w,1/h);this.out.uniforms.shp.value=o.shp??.14;this.pass(this.out,null);
  }
}
