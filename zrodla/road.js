// Nawierzchnia, tarki, pobocza; mokry asfalt z odbiciami, plamy swiatla, slady opon
import * as THREE from 'three';
import {G,patch,strip,tex,clamp,smooth} from './core.js';
export const REFL=/* glsl */`
uniform sampler2D uRefl; uniform vec2 uRes; uniform float uReflOn;
vec3 wetReflect(vec3 n,float blur){ vec2 uv=gl_FragCoord.xy/uRes; uv.x=1.-uv.x; vec2 o=vec2(-n.x,n.z)*.55; 
  float j=h21(gl_FragCoord.xy+fract(uTime)*71.)-.5; vec3 c=vec3(0.); float w=0.;
  for(int i=0;i<5;i++){ float t=(float(i)-1.6+j)*.5; float k=exp(-t*t*.8); vec2 q=clamp(uv+o*(.6+.3*float(i))+vec2(0.,t*blur),.002,.998); c+=min(textureLod(uRefl,q,0.).rgb,vec3(9.))*k; w+=k; }
  return c/w; }`;
const NRM=/* glsl */`vec3 nAt(vec3 t,float k){ return normalize(vec3((t.xy*2.-1.)*k,1.)); }`;
export async function buildRoad(track,mode,scene,Q){
  const W=track.W,N=track.N,grp=new THREE.Group(); const rally=mode==='rajd',city=mode==='miasto';
  const P=(i,d,y=0)=>[track.x[i]+track.tz[i]*d,track.y[i]+y,track.z[i]-track.tx[i]*d];
  const [aD,aN,gD,gN,cD]=await Promise.all([tex(rally?'gravel_d.webp':'asphalt_d.webp',true,true,Q.aniso),tex(rally?'gravel_n.webp':'asphalt_n.webp',false,true,Q.aniso),tex(rally?'dry_d.webp':'grass_d.webp',true,true,Q.aniso),tex(rally?'rocky_n.webp':'grass_n.webp',false,true,Q.aniso),tex(rally?'rocky_d.webp':'gravel_d.webp',true,true,Q.aniso)]);
  // --- jezdnia ---
  const lat=[-1,-.75,-.5,-.25,0,.25,.5,.75,1],rows=[];
  for(let i=0;i<N;i++)rows.push(lat.map(u=>P(i,u*W,rally?(-.05*Math.cos(u*9.4)*(1-Math.abs(u))):.05*(1-u*u)-.05)));
  const g=strip(rows,(i,j)=>[lat[j]*W,i*track.ds]);
  const prof=track.speedProfile(19,78,15); const m9=lat.length,ex=new Float32Array((N+1)*m9*2);
  for(let i=0;i<=N;i++)for(let j=0;j<m9;j++){const a=i%N;ex[(i*m9+j)*2]=track.line[a];ex[(i*m9+j)*2+1]=clamp((prof[a]-prof[(a+6)%N])*.55,0,1)+Math.min(1,Math.abs(track.smK[a])*30)*.5;}
  g.setAttribute('aRd',new THREE.BufferAttribute(ex,2));
  const L=track.L.toFixed(3);
  const map=rally?/* glsl */`
    vec2 q=vRd; vec3 t1=texture2D(map,q/2.6).rgb,t2=texture2D(map,q.yx/9.1+.3).rgb; float n=texture2D(uNoise,q/vec2(13.,46.)).g;
    vec3 col=mix(t1,t2,.42)*1.05; float rut=exp(-pow((abs(q.x-vEx.x*.5)-.82)/.36,2.)); col*=mix(1.,.72,rut*(.5+n*.5)); col=mix(col,col*vec3(1.18,1.08,.95)+.02,smoothstep(.45,.7,n)*.7); col*=vec3(.74,.82,.88); 
    diffuseColor.rgb=col; float puddle=0.; vec3 nT=nAt(texture2D(normalMap,q/2.6).rgb,1.5); float rgh=.95; float lineW=0.;`
  :/* glsl */`
    vec2 q=vRd; float s=q.y; vec3 t1=texture2D(map,q/2.7).rgb; vec3 t2=texture2D(map,q.yx/7.3+.37).rgb; float fine=t1.g*.6+t2.g*.4;
    float n1=texture2D(uNoise,q/vec2(37.,61.)).r,n2=texture2D(uNoise,q/vec2(5.,43.)).g,n3=texture2D(uNoise,vec2(q.x/1.9,s/210.)).b;
    float w0=fine*4.6; vec3 col=vec3(.058,.060,.066)*(.38+w0*.85)*(.80+.45*n1); col*=.92+.16*n3;
    float ln=exp(-pow((q.x-vEx.x)/1.9,2.)); float str=smoothstep(.35,.75,texture2D(uNoise,vec2(q.x*.9,s/130.)).b); col*=mix(1.,.62,ln*(.45+.55*str));
    // slady hamowania i poslizgow
    float sk=smoothstep(.60,.70,texture2D(uNoise,vec2(q.x*.62+floor(s/170.)*.37,s/75.)).b)*smoothstep(.45,.6,n2); col*=mix(1.,.42,sk*clamp(vEx.y*1.4,.12,1.)); 
    // laty i spoiny
    float seam=smoothstep(.05,.0,abs(q.x+.2+.02*sin(s*.7)))*.25; col*=1.-seam; float px=fwidth(q.x)+1e-4,py=fwidth(s)+1e-4;
    float ld=${city?`abs(abs(q.x)-${(W-.35).toFixed(2)})`:`abs(abs(q.x)-${(W-.16).toFixed(2)})`}; float wl=1.-smoothstep(${city?'.06':'.085'}-px,${city?'.06':'.085'}+px,ld);
    ${city?`float dash=(1.-smoothstep(.06-px,.06+px,abs(abs(q.x)-${(W/3).toFixed(2)})))*step(fract(s/9.),.38); wl=max(wl,dash);`:''}
    // linia startu + pola startowe
    float sm=mod(s+${(track.L/2).toFixed(3)},${L})-${(track.L/2).toFixed(3)}; 
    if(sm>-.1&&sm<1.3&&abs(q.x)<${(W-.3).toFixed(2)}){ float ck=mod(floor(q.x/.6)+floor(sm/.6),2.); wl=max(wl,ck*step(0.,sm)*step(sm,1.2)); }
    if(sm<-3.&&sm>-108.){ float k=floor((-sm-3.)/8.); float o=(-sm-3.)-k*8.; float cx=mod(k,2.)<.5?2.6:-2.6; if(k<12.){ float bx=abs(q.x-cx); float bar=step(o,.16)*step(bx,1.25); float sd=step(abs(bx-1.2),.06)*step(o,1.7); wl=max(wl,max(bar,sd)); } }
    wl*=.62+.38*smoothstep(.25,.6,n2+fine*2.); col=mix(col,vec3(.55,.54,.51),wl*.88);
    float dirt=smoothstep(${(W-1.6).toFixed(2)},${W.toFixed(2)},abs(q.x)); col=mix(col,vec3(.16,.135,.10)*(.6+w0*.5),dirt*.45*n1);
    float puddle=smoothstep(.46,.66,n1*.75+n2*.32+.16*smoothstep(3.,6.5,abs(q.x)))*uWet; float wetA=uWet*(.75+.25*n2);
    col*=mix(1.,.42,wetA); diffuseColor.rgb=col; vec3 nT=nAt(texture2D(normalMap,q/2.7).rgb,mix(1.15,.35,wetA)*(1.-puddle)); 
    if(uWet>.5&&uRain>0.){ vec2 rp=q*2.2; vec2 ic=floor(rp); float h=h21(ic); vec2 fc=fract(rp)-.5-(vec2(h,fract(h*17.))-.5)*.5; float tt=fract(uTime*(1.1+h*.5)+h*9.); float rr=length(fc); float ring=sin((rr-tt*.45)*46.)*exp(-abs(rr-tt*.45)*22.)*(1.-tt); float fd=exp(-length(vViewPosition)*.045); nT.xy+=normalize(fc+1e-4)*ring*.45*uRain*fd; nT=normalize(nT);} 
    float rgh=mix(mix(.80,.52,ln*str*.8),mix(.30,.05,puddle),wetA); rgh=mix(rgh,.45,wl*.4*(1.-wetA)); float lineW=wl;`;
  const u={uRain:G.uRain??={value:0}};
  const mat=patch(new THREE.MeshStandardMaterial({map:aD,normalMap:aN,roughness:1,metalness:0,envMapIntensity:rally?.8:.9}),{u,
    pv:'attribute vec2 aRd; varying vec2 vRd; varying vec2 vEx; varying vec3 vT;',v0:'vRd=uv; vEx=aRd;',
    pf:'varying vec2 vRd; varying vec2 vEx; '+NRM+REFL, map, rough:'roughnessFactor=rgh;',
    nrm:/* glsl */`{ vec3 dp1=dFdx(wPos),dp2=dFdy(wPos); vec2 d1=dFdx(vRd),d2=dFdy(vRd); vec3 T=normalize(dp1*d2.y-dp2*d1.y),Bt=normalize(dp2*d1.x-dp1*d2.x); if(d1.x*d2.y-d2.x*d1.y<0.){T=-T;Bt=-Bt;} vec3 up=vec3(0.,1.,0.); vec3 wn=normalize(T*nT.x+Bt*nT.y+up*nT.z); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }`,
    end:/* glsl */`
    if(uNight>.5){ // sodowe i neonowe swiatlo latarni liczone analitycznie
      float P=36.; float ds=mod(vRd.y+P*.5,P)-P*.5; float sd=mod(floor((vRd.y+P*.5)/P),2.)<.5?1.:-1.; float dx=vRd.x-sd*${(W-1.6).toFixed(2)}; float r2=ds*ds+dx*dx; float pool=1./(1.+r2*.030); pool*=pool; outgoingLight+=diffuseColor.rgb*vec3(1.0,.74,.46)*pool*6.5;
      float P2=54.; float k2=floor(vRd.y/P2); float d2=mod(vRd.y,P2)-P2*.5; float h=h11(k2+3.); vec3 nc=.55+.45*cos(6.283*(h+vec3(0.,.33,.67))); nc=mix(nc,vec3(1.,.12,.45),step(.6,h)); float sd2=h11(k2*1.7)<.5?1.:-1.; float ed=(${W.toFixed(1)}+2.5-vRd.x*sd2); outgoingLight+=diffuseColor.rgb*nc*7./(1.+ed*ed*.12+d2*d2*.02);
    }
    if(uReflOn>.5&&uWet>.05){ vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 V=normalize(cameraPosition-wPos); float ndv=max(V.y,.0); float F=.025+.975*pow(1.-ndv,5.); F=mix(F*.72,min(F*1.9+.05,1.),puddle)*(1.-lineW*.25); vec3 rc=wetReflect(vec3(wn.x*viewMatrix[0][0]+wn.z*viewMatrix[2][0],0.,wn.x*viewMatrix[0][2]+wn.z*viewMatrix[2][2]),mix(.11,.022,puddle)); vec3 spec=reflectedLight.indirectSpecular; outgoingLight=outgoingLight-spec*uWet+rc*F*uWet; }`});
  const road=new THREE.Mesh(g,mat); road.receiveShadow=true; road.layers.enable(2); road.frustumCulled=false; grp.add(road);
  // --- pobocza do bariery i troche dalej ---
  const vr=(side)=>{const R=[],A=[];const fr=[0,.12,.3,.55,.8,1,1.35];for(let i=0;i<N;i++){const b=(side>0?track.bl:track.br)[i];const r=fr.map((f,j)=>{const d=W+f*b+(j===6?6:0);let y=-.012-(j===0?0:.03);if(rally)y+=smooth(.3,1,f)*.75+(j===6?.5:0);else if(!city)y+=j===6?-.6:0;else y+=j>0?.0:0;return P(i,side*d,y);});if(side<0){/* odwracamy kolejnosc dla orientacji */r.reverse();}R.push(r);}
    const gg=strip(R,(i,j)=>{const jj=side<0?6-j:j;const b=(side>0?track.bl:track.br)[i%N];return[side*(W+fr[jj]*b),i*track.ds];});const e=new Float32Array((N+1)*7*2);for(let i=0;i<=N;i++)for(let j=0;j<7;j++){const jj=side<0?6-j:j;const o=(i*7+j)*2;e[o]=fr[jj];const b=(side>0?track.bl:track.br)[i%N];e[o+1]=clamp((b-6.5)/5,0,1);}gg.setAttribute('aRd',new THREE.BufferAttribute(e,2));return gg;};
  const vm=patch(new THREE.MeshStandardMaterial({map:gD,normalMap:gN,roughness:1}),{u:{tGr:{value:cD},tAs:{value:aD}},pv:'attribute vec2 aRd; varying vec2 vRd; varying vec2 vEx;',v0:'vRd=uv; vEx=aRd;',pf:'varying vec2 vRd; varying vec2 vEx; uniform sampler2D tGr; uniform sampler2D tAs;'+NRM+REFL,
    map:/* glsl */`vec2 q=vRd; float n1=texture2D(uNoise,q/47.).r,n2=texture2D(uNoise,q/9.).g; float e=abs(q.x)-${W.toFixed(2)};
      ${city?`vec3 col=vec3(.10,.10,.105)*(.6+texture2D(tAs,q/1.8).g*5.)*(.7+.5*n1); float sl=step(fract(q.y/1.5),.02)+step(fract(q.x/1.5),.02); col*=1.-.35*min(sl,1.); col*=mix(1.,.5,uWet); float gr=0.; float puddle=smoothstep(.5,.7,n1)*uWet;`
      :rally?`vec3 a=texture2D(map,q/3.1).rgb,b=texture2D(tGr,q/3.7).rgb; vec3 col=mix(b*.8,a*vec3(.86,.74,.52),smoothstep(.3,.62,n1+n2*.4-.18)); col*=.62; float gr=1.; float puddle=0.;`
      :`vec3 g1=texture2D(map,q/2.3).rgb,g2=texture2D(map,q.yx/8.7).rgb; vec3 col=mix(g1,g2,.45)*vec3(.66,.86,.40)*(.42+.62*n1); col=mix(col,col*vec3(1.55,1.2,.75),smoothstep(.5,.75,n2)*.55);
        float gr=1.; vec3 gv=texture2D(tGr,q/2.1).rgb*vec3(1.0,.98,.95)*.62; float gz=vEx.y*smoothstep(1.6,2.2,e+n2*.6)*(1.-smoothstep(.93,1.,vEx.x)); col=mix(col,gv,gz); 
        float ap=1.-smoothstep(1.25,1.6,e+(n2-.5)*.5); vec3 as=vec3(.075,.074,.075)*(.5+texture2D(tAs,q/2.7).g*4.); as=mix(as,vec3(.15,.12,.08),n2*.5); col=mix(col,as,ap*.92); gr=1.-ap;
        float mow=step(.5,fract(q.y/13.)); col*=1.-.07*mow*gr*(1.-gz); float puddle=0.; col*=mix(1.,.55,uWet);`} 
      diffuseColor.rgb=col;`,rough:`roughnessFactor=mix(.95,${city?'.12':'.55'},uWet);`,nrm:/* glsl */`{vec3 nT=nAt(texture2D(normalMap,q/2.3).rgb,${city?'.0':'1.6*gr'}); vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); wn=normalize(wn+vec3(nT.x,0.,nT.y)*.8); normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`,
    end:city?/* glsl */`{ float P=36.; float ds=mod(vRd.y+P*.5,P)-P*.5; float r2=ds*ds+e*e; float pool=1./(1.+r2*.04); outgoingLight+=diffuseColor.rgb*vec3(1.,.74,.46)*pool*pool*4.; if(uReflOn>.5){ vec3 V=normalize(cameraPosition-wPos); float F=.03+.97*pow(1.-max(V.y,0.),5.); outgoingLight+=wetReflect(vec3(0.),.12)*F*.8*uWet; } }`:''});
  for(const s of[1,-1]){const m=new THREE.Mesh(vr(s),vm);m.receiveShadow=true;m.layers.enable(2);m.frustumCulled=false;grp.add(m);}
  // --- tarki ---
  if(!rally){
    const km=patch(new THREE.MeshStandardMaterial({roughness:.6}),{pv:'varying vec2 vRd;',v0:'vRd=uv;',pf:'varying vec2 vRd;'+REFL,map:/* glsl */`vec2 q=vRd; float py=fwidth(q.y)+1e-4; float ph=fract(q.y/${city?'2.':'3.2'}); float w=py/3.2; float c=smoothstep(.5-w,.5+w,ph)-smoothstep(1.-w,1.,ph); c=mix(c,.5,clamp(w*1.4,0.,1.));
      float n=texture2D(uNoise,q/vec2(1.3,7.)).b,n2=texture2D(uNoise,q/vec2(3.,31.)).g; vec3 col=mix(vec3(.50,.035,.028),vec3(.62,.60,.56),c); col*=.55+.6*n; col=mix(col,vec3(.045),smoothstep(.45,.75,n2)*.62); 
      ${city?'':'float gb=smoothstep(1.02,1.06,q.x); col=mix(col,vec3(.05,.20,.09)*(.6+.6*n),gb);'} col*=mix(1.,.62,uWet); diffuseColor.rgb=col;`,rough:'roughnessFactor=mix(.72,.16,uWet);',
      end:`if(uReflOn>.5&&uWet>.05){ vec3 V=normalize(cameraPosition-wPos); float F=.03+.97*pow(1.-max(V.y,0.),5.); outgoingLight+=wetReflect(vec3(0.),.08)*F*.6*uWet; }`});
    for(const sd of[1,-1]){const R=[];let any=false;for(let i=0;i<N;i++){const k=track.wide[i]*sd;/*>0 wewnetrzny*/const on=city?Math.abs(track.wide[i])>.006:(k>.0035||k<-.0042||(track.wide[(i+N-26)%N]*sd<-.006));const pr=city?[[-.02,.0],[.25,.05],[.55,.055],[.6,-.02]]:[[-.02,-.004],[.25,.03],[.95,.075],[1.02,.03],[1.9,.02],[1.92,-.05]];let r=pr.map(p=>P(i,sd*(W+p[0]),p[1]));if(sd<0)r.reverse();r.skip=!on;any||=on;R.push(r);}
      const M=R[0].length;const xs=city?[0,.25,.55,.6]:[0,.25,.95,1.02,1.9,1.92];if(any){const m=new THREE.Mesh(strip(R,(i,j)=>[xs[sd<0?M-1-j:j],i*track.ds]),km);m.receiveShadow=true;m.layers.enable(2);m.frustumCulled=false;grp.add(m);}}
  }
  scene.add(grp);return{grp,road,mat};
}
