// Samochody: jeden model (Car Concept CC BY 4.0 + wlasne elementy wyscigowe), rysowany instancjami z malowaniami
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {G,patch,tex,canvasTex,keepMask,clamp} from './core.js';
export const COLORS=[{n:'Czerwień wyścigowa',c:0x880302},{n:'Biel perłowa',c:0xb9bab8},{n:'Błękit nocy',c:0x06265e},{n:'Zieleń leśna',c:0x043a1c},{n:'Żółć toru',c:0xc07a02},{n:'Grafit',c:0x17191c},{n:'Pomarańcz',c:0xb93402},{n:'Srebro',c:0x74797e}];
const RIV=[[0x0b4f63,3],[0xb4b5b3,1],[0x111315,2],[0xb06a02,4],[0x05224f,5],[0x5e0a08,1],[0x0a3f20,4],[0x8b9094,3],[0xa83202,2],[0x2a0f45,5],[0xb9b8b0,4]];
export const WHEELS=[[.955,.384,1.486],[-.955,.384,1.486],[.962,.384,-1.314],[-.962,.384,-1.314]];
let lib=null;
async function load(){ if(lib)return lib; const [g,ao]=await Promise.all([new GLTFLoader().loadAsync('assets/car.glb'),tex('car_ao.webp',false,false)]); ao.flipY=false; ao.needsUpdate=true; const L=[{},{},{}]; g.scene.traverse(o=>{if(o.isMesh){const m=o.name.match(/^L(\d)_(.+)$/);if(m){o.updateMatrixWorld(true);L[m[1]][m[2]]=o.geometry;}}}); lib={L,ao}; return lib; }
/** drugie nadwozie: ta sama siatka wygieta na GT z silnikiem z przodu (cofnieta kabina, wysoka maska, szersze biodra) + wlasna aerodynamika */
let lib2=null,lib3=null;const sm=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);};
function warp(x,y,z,wing){if(wing)return[x*.93,y-.10,z-.10];const ax=Math.abs(x),up=sm(.60,.86,y),mid=sm(1.75,.9,Math.abs(z+.05));let X=x,Y=y,Z=z;Z-=.30*up*mid;Y+=.055*sm(.84,1.10,y)*mid;const nose=sm(1.0,2.0,z)*sm(.42,.70,y);Y+=.085*nose*(1-.5*sm(.5,1.0,ax));if(z>1.95)Z-=(z-1.95)*.28*sm(.2,.6,y);const hip=Math.exp(-Math.pow((z+1.15)/.62,2))*sm(.30,.55,y)*sm(1.0,.72,y);X*=1+.040*hip*sm(.4,.9,ax);const tl=sm(-1.45,-1.95,z);Y+=.075*tl*sm(.62,.90,y);Z-=.05*tl;return[X,Y,Z];}
/** auto gracza: karbonowy pakiet aerodynamiczny, poszerzone nadkola, ostrzejsze krawedzie */
function warpC(x,y,z,wing){if(wing)return[x*1.06,y+.055,z-.13+(z+1.95)*.30];const ax=Math.abs(x);let X=x,Y=y,Z=z;const w=c=>Math.exp(-Math.pow((z-c)/.56,2))*sm(.16,.42,y)*sm(1.02,.66,y)*sm(.45,.88,ax);X*=1+.058*w(-1.30)+.044*w(1.46);Y+=.022*Math.exp(-Math.pow((z-1.46)/.5,2))*sm(.55,.75,y)*sm(.4,.75,ax);const cr=Math.exp(-Math.pow((ax-.40)/.055,2))*sm(.9,1.4,z)*sm(2.35,2.0,z)*sm(.5,.62,y);Y+=.016*cr;const lip=sm(-1.62,-1.95,z)*sm(.70,.92,y);Y+=.050*lip;Z-=.045*lip;return[X,Y,Z];}
export const WING={span:1.58};
/** usuwa z modelu stare skrzydlo: osobne kawalki siatki siegajace wysoko nad tylna klape */
function cutWing(g){const p=g.attributes.position,ix=g.index.array,id=new Map(),of=[],par=[],hi=[],fr=[];const f=a=>{while(par[a]!==a)a=par[a]=par[par[a]];return a;};for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*2e3)).join();let n=id.get(k);if(n===undefined){n=par.length;id.set(k,n);par.push(n);hi.push(p.getY(i));fr.push(p.getZ(i));}of.push(n);}
  for(let i=0;i<ix.length;i+=3)for(const j of[1,2]){const a=f(of[ix[i]]),b=f(of[ix[i+j]]);if(a!==b){par[b]=a;hi[a]=Math.max(hi[a],hi[b]);fr[a]=Math.max(fr[a],fr[b]);}}
  const o=[];for(let i=0;i<ix.length;i+=3){const a=f(of[ix[i]]);if(!(hi[a]>1.2&&fr[a]<-1.3))o.push(ix[i],ix[i+1],ix[i+2]);}g.setIndex(o);}
/** tylne swiatla auta gracza: listwy na tylnych rogach, pod skrzydlem i nad rurami, zawiniete na bok; linia (x,z) zdjeta z siatki nadwozia na wysokosci 0,72.
    y0,y1: dol i gora listwy, u0,u1: poczatek i koniec na linii, d: wysuniecie nad blache, mark: uv dla swiatla (-3 pozycyjne, -2 hamowania) albo -1 dla obudowy */
const REAR=new THREE.CatmullRomCurve3([[.46,-1.898],[.58,-1.884],[.68,-1.870],[.80,-1.845],[.91,-1.813],[1.007,-1.780],[1.078,-1.750],[1.110,-1.720],[1.124,-1.690],[1.137,-1.655]].map(a=>new THREE.Vector3(a[0],0,a[1])));
function lampStrip(y0,y1,u0,u1,d,mark){const n=26,o=[],up=x=>.045*(x-.46);for(const s of[-1,1]){const R=[];for(let i=0;i<=n;i++){const u=u0+(u1-u0)*i/n,p=REAR.getPointAt(u),t=REAR.getTangentAt(u),nx=-t.z*-1,nz=-t.x,e=up(p.x),k=.003;/* przekroj: tyl w blasze, przod ze scieta krawedzia */
      R.push([[y0,-.03],[y0,d-k],[y0+k,d],[y1-k,d],[y1,d-k],[y1,-.03]].map(([y,h])=>[s*(p.x+nx*h),y+e,p.z+nz*h]));}
    const q=(a,b,c,d)=>{s<0?o.push(...a,...b,...c,...a,...c,...d):o.push(...a,...c,...b,...a,...d,...c);};for(let i=0;i<n;i++)for(let j=0;j<5;j++)q(R[i][j],R[i+1][j],R[i+1][j+1],R[i][j+1]);for(const[A,f]of[[R[0],0],[R[n],1]])for(const[a,b,c,e]of[[0,1,4,5],[1,2,3,4]])f?q(A[a],A[e],A[c],A[b]):q(A[a],A[b],A[c],A[e]);}
  const g=new THREE.BufferGeometry(),m=o.length/3;g.setAttribute('position',new THREE.Float32BufferAttribute(o,3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(m*2).fill(mark),2));g.computeVertexNormals();g.setIndex([...Array(m).keys()]);return g;}
function second(L,kind=0){if(kind?lib3:lib2)return kind?lib3:lib2;const box=(w,h,d,x,y,z,rx=0,ry=0,rz=0)=>{const g=new THREE.BoxGeometry(w,h,d);g.rotateX(rx);g.rotateY(ry);g.rotateZ(rz);g.translate(x,y,z);return g;};
  const plate=(pts,t,x=0)=>{const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(-p[0],p[1])));const g=new THREE.ExtrudeGeometry(s,{depth:t,bevelEnabled:true,bevelSize:.006,bevelThickness:.004,bevelSegments:1});g.rotateY(Math.PI/2);g.translate(x-t/2,0,0);return g;};
  /* skrzydlo auta gracza: nizsze i wezsze niz u rywali, zeby zza auta bylo widac dach i tylna szybe */
  const foil=(c,t,cam,span,y,z,a)=>{const up=[],lo=[];for(let i=0;i<=12;i++){const x=i/12,th=5*t*(.2969*Math.sqrt(x)-.126*x-.3516*x*x+.2843*x**3-.1036*x**4),cl=-cam*4*x*(1-x);up.push(new THREE.Vector2(x*c,(cl+th)*c));lo.push(new THREE.Vector2(x*c,(cl-th)*c));}const g=new THREE.ExtrudeGeometry(new THREE.Shape([...up,...lo.reverse()]),{depth:span,bevelEnabled:false,steps:1});g.translate(0,0,-span/2);g.rotateZ(a);g.rotateY(Math.PI/2);g.translate(0,y,z);return g;};
  const neck=x=>{const B=(a,b,c,d)=>[...Array(8).keys()].map(i=>{const t=(i+1)/8,u=1-t;return[0,1].map(k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k]);});return plate([[-1.50,.90],[-1.70,.88],...B([-1.70,.88],[-1.74,.98],[-1.69,1.115],[-1.86,1.128]),[-2.04,1.116],[-2.04,1.136],...B([-2.04,1.136],[-1.80,1.176],[-1.60,1.17],[-1.50,.90]).slice(0,-1)],.014,x);};
  const wg=(h,x0,x1,zt,zb,y0,t=.018)=>[-1,1].map(s=>plate([[zt,y0],[zt+.30,y0+h],[zb,y0+h+.03],[zb,y0]],t,s*x0));
  const add=kind?{
    carbon:[...[-1,1].flatMap(s=>[box(.22,.009,.24,s*1.05,.33,2.08,-.24,0,s*.12),box(.17,.009,.18,s*1.065,.47,1.97,-.26,0,s*.12),box(.010,.10,.24,s*1.158,.345,2.08,-.24,s*.05),box(.10,.030,2.05,s*1.10,.115,.08),box(.012,.17,.62,s*1.150,.21,-.62,0,0,-s*.10),box(.012,.12,.34,s*1.150,.19,.86,0,0,-s*.10),box(.10,.055,.62,s*.40,1.185,-.60,.0)]),foil(.32,.10,.07,WING.span,1.082,-1.84,.10),foil(.12,.09,.05,WING.span,1.150,-2.13,.42),neck(.36),neck(-.36),box(1.62,.022,.22,0,.080,2.31),box(.46,.12,.44,0,1.200,-.05,.12),plate([[-.28,1.13],[-.62,1.27],[-1.10,1.26],[-1.70,1.02],[-1.2,.98],[-.6,1.08]],.014),...[-3,-2,-1,1,2,3].map(i=>box(.013,.21,.56,i*.21,.20,-1.98,.18)),...[-1,1].map(s=>box(.50,.016,.10,s*.62,.955,-1.90,-.7))],
    paint2:[-1,1].map(s=>plate([[-1.80,1.02],[-1.815,1.15],[-1.86,1.185],[-2.24,1.235],[-2.265,1.225],[-2.265,1.10],[-2.20,1.045],[-1.90,1.01]],.010,s*(WING.span/2+.006))),
    black:[lampStrip(.668,.768,0,1,.008,-1),box(.36,.080,.02,0,1.212,.178,.12),...[-1,1].flatMap(s=>[0,1,2,3,4].map(i=>box(.20,.010,.045,s*.80,.842-.004*i,1.28+i*.075,.55,0,-s*.16))),...[-1,1].flatMap(s=>[0,1,2].map(i=>box(.24,.010,.05,s*.24,.825-.016*i,1.22+i*.09,.5)))],
    neon:[...[-1,1].map(s=>box(.022,.016,2.1,s*1.045,.092,.06)),box(1.5,.016,.022,0,.060,2.30),box(1.3,.016,.022,0,.130,-1.92)]}:{paint:[plate([[.02,1.15],[-.45,1.235],[-1.15,1.25],[-1.72,1.22],[-1.80,1.0],[-1.2,1.0],[-.5,1.10]],.018)],
    carbon:[...[-1,1].flatMap(s=>[box(.26,.012,.20,s*1.03,.40,2.02,-.22,0,s*.10),box(.22,.012,.16,s*1.05,.52,1.90,-.22,0,s*.10)]),box(.50,.10,.34,0,1.215,.02,.10),box(1.72,.03,.07,0,1.03,-1.93,-.5)],
    black:[box(.40,.066,.03,0,1.222,.195,.10),...[0,1,2,3].flatMap(i=>[-1,1].map(s=>box(.30,.012,.05,s*.34,.80-.012*i,1.16+i*.085,.45)))]};
  const plain=(g)=>{const c=new THREE.BufferGeometry();for(const n of['position','normal','uv']){const t=g.attributes[n],k=n==='uv'?2:3,m=g.attributes.position.count,f=new Float32Array(m*k);if(t)for(let i=0;i<m;i++)for(let j=0;j<k;j++)f[i*k+j]=t.getComponent(i,j);else f.fill(-1);c.setAttribute(n,new THREE.BufferAttribute(f,k));}c.setIndex(g.index?[...g.index.array]:[...Array(g.attributes.position.count).keys()]);return c;};
  const out=L.map((q,li)=>{const o={};if(kind)q={...q,neon:null};for(const k in q){if(k.startsWith('w_')){o[k]=q[k];continue;}if(k==='neon'){o[k]=mergeGeometries(add[k].map(b=>{const c=plain(b);c.attributes.uv.array.fill(-1);return c;}));continue;}let g=plain(q[k]);if(kind&&(k==='carbon'||k==='paint2'))cutWing(g);if(kind&&k==='tail'){o[k]=/* siatka 2 sluzy tylko odbiciu na mokrej drodze: tam swiatlo jest slabe, zeby pod autem nie bylo dwoch czerwonych plam */li===2?lampStrip(.684,.752,.035,.985,.013,-4):mergeGeometries([lampStrip(.726,.752,.035,.985,.013,-3),lampStrip(.684,.716,.035,.985,.013,-2)]);continue;}/* stare miejsce swiatel zostaje czarna listwa */if(kind&&k==='black'&&q.tail)g=mergeGeometries([g,plain(q.tail)]);const p=g.attributes.position,cab=['driver','visor','suit','cage'].includes(k);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const wing=k==='paint2'?y>1.1&&z<-1.2:(k==='carbon'||k==='black')&&y>1.17&&z<-1.3;const r=kind?(cab?[x,y,z]:warpC(x,y,z,wing)):cab?[x,y+.02,z-.27]:warp(x,y,z,wing);p.setXYZ(i,r[0],r[1],r[2]);}
      const nr=g.attributes.normal.clone();g.computeVertexNormals();const n2=g.attributes.normal;for(let i=0;i<n2.count;i++){/* gdzie nowy kierunek mocno sie rozni, byla ostra krawedz: zostaje oryginal */const d=n2.getX(i)*nr.getX(i)+n2.getY(i)*nr.getY(i)+n2.getZ(i)*nr.getZ(i);if(!(d>.80))n2.setXYZ(i,nr.getX(i),nr.getY(i),nr.getZ(i));}
      if(add[k])g=mergeGeometries([g,...add[k].map(b=>{const c=plain(b);c.attributes.uv.array.fill(-1);return c;})]);o[k]=g;}return o;});if(kind)lib3=out;else lib2=out;return out;}
/** dwie rury wydechowe auta gracza: gruba wywinieta krawedz, ciemne wnetrze, kolnierz przy zderzaku; wylot w (+-.42, .44, -2.15) */
export const PIPE=[.42,.44,-2.15];
function exhaust(){const L=(p,n)=>{const g=new THREE.LatheGeometry(p.map(a=>new THREE.Vector2(a[0],-a[1])),n);g.rotateX(-Math.PI/2);return g;};const o=[];for(const s of[-1,1])for(const g of[L([[.079,.30],[.079,.055],[.083,.028],[.088,.012],[.0885,.004],[.085,-.001],[.078,.001],[.0735,.010],[.071,.030],[.069,.17],[.0005,.17]],30),L([[.109,.25],[.109,.216],[.105,.207],[.079,.207]],30)]){g.translate(s*PIPE[0],PIPE[1],PIPE[2]);g.attributes.uv.array.fill(-1);o.push(g);}return mergeGeometries(o);}
function numbers(){ return canvasTex(1024,1024,(c)=>{c.fillStyle='#000';c.fillRect(0,0,1024,1024);c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';const N=[27,8,14,33,46,5,62,19,88,21,75,9,3,54,77,12];N.forEach((n,i)=>{const x=(i%4)*256+128,y=(i>>2)*256+136;c.font='italic 900 168px "Arial Black",Arial,sans-serif';c.save();c.translate(x,y);c.scale(n>9?.80:1,1.05);c.fillText(n,-6,0);c.restore();});},{srgb:false}); }
const DEC=/* glsl */`
varying vec3 vO; varying vec3 vON; flat varying vec4 vCar; varying vec2 vAo; varying float vSpd; uniform sampler2D tNum; uniform sampler2D tAo; uniform float uCock; uniform vec2 uGlow; uniform vec3 uFire; float vGr=0.;
float num(vec2 p){ if(abs(p.x)>.5||abs(p.y)>.5) return 0.; float n=floor(vCar.x); vec2 c=vec2(mod(n,4.),3.-floor(n/4.)); return texture2D(tNum,(c+p+.5)/4.).r; }
float disc(vec2 p,float r){ float d=length(p)-r; return 1.-smoothstep(-fwidth(d),fwidth(d),d); }
float ln(float d,float w){ float a=abs(d)-w; return 1.-smoothstep(-fwidth(a),fwidth(a),a); }
varying float vHead;
float gCarb=0.;
// karbon: splot skosny 2x2; jasnosc wlokien zalezy od kierunku patrzenia (jak w prawdziwej tkaninie)
vec3 weave(vec3 p,vec3 n,vec3 vd,out vec3 dn){ vec3 a=abs(n); vec2 q=(a.y>.6?p.xz:(a.x>.6?p.zy:p.xy))*150.; vec2 i=floor(q),f=fract(q)-.5; float k=step(2.,mod(i.x-i.y,4.)); float fd=clamp(1.25-length(fwidth(q))*.75,0.,1.); float t=k>.5?f.x:f.y; float al=k>.5?f.y:f.x; float r=1.-4.*t*t*.55; vec3 ax1=a.y>.6?vec3(1.,0.,0.):(a.x>.6?vec3(0.,0.,1.):vec3(1.,0.,0.)),ax2=a.y>.6?vec3(0.,0.,1.):vec3(0.,1.,0.); vec3 fb=k>.5?ax2:ax1,ac=k>.5?ax1:ax2; dn=(ac*t*.55+fb*al*.10)*fd; float an=1.-pow(abs(dot(vd,fb)),2.); vec3 c=vec3(.010,.0105,.0115)+vec3(.050,.052,.056)*r*mix(.30,1.,an)*mix(.75,1.15,k); return mix(vec3(.017,.0175,.019),c*.80*(.85+.3*fract(sin(dot(i,vec2(3.1,7.7)))*43.)),fd); }
float accent(vec3 p,float ax){ // panele w kolorze wybranym w menu
  float w=.004; float s1=p.y-.60-.19*(p.z+.25)*step(-.25,p.z)-.05*(p.z+.25)*step(p.z,-.25); float sd=smoothstep(-w,w,s1)*mix(smoothstep(.70,.708,ax),smoothstep(.30,.34,abs(vON.x)),smoothstep(-1.62,-1.60,p.z))*step(p.y,.96); 
  float hd=smoothstep(.205,.213,ax)*(1.-smoothstep(.40+.06*(p.z-1.),.408+.06*(p.z-1.),ax))*step(.55,p.z)*step(.25,vON.y); float fn=smoothstep(.62,.63,ax)*step(.5,vON.y)*step(.95,p.z)*step(p.z,2.05);
  float dk=smoothstep(.50,.508,ax)*step(.3,vON.y)*step(p.z,-.55); float ns=step(1.9,p.z)*smoothstep(.40,.41,p.y)*(1.-smoothstep(.50,.51,p.y)); return clamp(max(max(sd,hd),max(max(fn,dk),ns)),0.,1.); }
vec3 cDn=vec3(0.);
vec3 livery(vec3 b){ vec3 p=vO; float L=vCar.y; vec3 lt=vec3(.60,.595,.58),dk=vec3(.012,.013,.015); vec3 c=b; float ax=abs(p.x);
  if(L<.5){ // gracz: widoczny karbon z panelami w kolorze z menu
    float ac=accent(p,ax); if(ac<.5){ gCarb=1.; vec3 dn; vec3 vd=normalize((vec4(normalize(vViewPosition),0.)*viewMatrix).xyz); vd=vec3(vd.x*cos(vHead)-vd.z*sin(vHead),vd.y,vd.x*sin(vHead)+vd.z*cos(vHead)); c=weave(p,vON,vd,dn); cDn=dn; } }
  else if(L<1.5){ float d=ax-.24; c=mix(c,vec3(.42,.015,.012),ln(d,.10)); }
  else if(L<2.5){ float d=p.z*.55+p.y*1.3-.95; float e=smoothstep(-fwidth(d),fwidth(d),d); c=mix(b,vec3(.50,.10,.01),(1.-e)*step(p.z,1.1)); }
  else if(L<3.5){ float d=p.y-.56-.16*sin(p.z*1.1+.5); c=mix(b,lt,smoothstep(-fwidth(d),fwidth(d),-d)); }
  else if(L<4.5){ float d=ax-.10; c=mix(c,dk,ln(ax-.17,.13)); c=mix(c,dk,ln(p.y-.36,.05)*step(.35,abs(vON.x))); }
  else { float d=fract((p.z+ax*.7)*1.15)-.5; float m=smoothstep(.2,-1.5,p.z); c=mix(b,vec3(.03,.30,.36),step(d,m-.5)*step(.0,m)); }
  // tarcze z numerem
  if(abs(vON.x)>.42){ vec2 q=vec2((p.z-.02)*-sign(p.x),p.y-.535); float k=disc(q,.232); c=mix(c,lt,k); c=mix(c,dk,num(q/.40)*k); }
  if(vON.y>.55&&p.z>.8){ vec2 q=vec2(-p.x,p.z-1.72)*vec2(-1.,1.); float k=disc(q,.20); c=mix(c,lt,k); c=mix(c,dk,num(vec2(p.x,-q.y)/.34*vec2(1.,1.))*k); }
  // wloty i kratki: czarna siatka o strukturze plastra, malowana na krzywiznach nadwozia
  float gr=0.; if(vON.z<-.15&&p.z<-1.35){ float h=abs(p.y-.555+.05*ax*ax)-.085*(1.-.35*smoothstep(.55,.92,ax)); gr=max(gr,(1.-smoothstep(-.004,.004,h))*(1.-smoothstep(.90,.91,ax))); }
  if(vON.z>.05&&p.z>1.75){ float h=abs(p.y-.29-.03*ax)-.085*(1.-.4*smoothstep(.3,.95,ax)); float g=(1.-smoothstep(-.004,.004,h))*(1.-smoothstep(.93,.94,ax)); g*=smoothstep(.020,.026,abs(ax-.46)); gr=max(gr,g); }
  if(vON.y>.4&&p.z>1.0&&p.z<2.2){ vec2 q=vec2(ax-.46-.10*(p.z-1.55),p.z-1.50); float h=max(abs(q.x)-.10,abs(q.y+q.x*.6)-.030); gr=max(gr,1.-smoothstep(-.004,.004,h)); h=max(abs(q.x)-.085,abs(q.y+.11+q.x*.6)-.022); gr=max(gr,1.-smoothstep(-.004,.004,h)); }
  if(gr>0.){ vec2 q=(abs(vON.y)>.6?p.xz:p.xy)*58.; vec2 r=vec2(1.,1.732),a1=mod(q,r)-r*.5,a2=mod(q+r*.5,r)-r*.5; vec2 gg=dot(a1,a1)<dot(a2,a2)?a1:a2; float hx=max(abs(gg.x),dot(abs(gg),vec2(.5,.866))); float m=smoothstep(.34,.44,hx); float fd=clamp(1.2-length(fwidth(q))*.9,0.,1.); c=mix(c,mix(vec3(.007),vec3(.004)+vec3(.035)*m,fd),gr); vGr=gr; }
  // brud zbierany w czasie wyscigu: dol nadwozia, za kolami, tyl; do tego kurz i owady z przodu
  float di=fract(vCar.x)*1.1; if(di>.02){ float n=texture2D(uNoise,vec2(p.z*.55+p.x*.3,p.y*.9)+floor(vCar.x)*.13).g,n2=texture2D(uNoise,vec2(p.z*3.1,p.y*2.3+p.x*2.)).b; float low=smoothstep(.62,.10,p.y+.10*n); float ar=0.; for(int i=0;i<2;i++){ vec2 w=vec2(p.z-(i==0?1.486:-1.314),p.y-.384); ar=max(ar,smoothstep(.80,.36,length(w-vec2(-.16,.02)))*step(.55,ax)); } float bk=smoothstep(-1.45,-1.95,p.z)*smoothstep(1.,.35,p.y); float str=smoothstep(.45,.8,texture2D(uNoise,vec2(p.z*.12,p.y*5.+p.x)).b); float a=clamp((low*.85+ar*.75+bk*.7+.16*str)*(.45+1.1*n)*(.55+.9*n2),0.,1.)*di; vec3 dc=mix(vec3(.115,.098,.080),vec3(.030,.029,.028),clamp(ar+bk*.5,0.,1.)); c=mix(c,dc,a*.88); vGr=max(vGr,a*.9); 
    float sp=step(.985-.02*di,h21(floor(vec2(p.x,p.z+p.y)*64.)))*smoothstep(1.2,2.2,p.z); c=mix(c,vec3(.03,.025,.02),sp*.7*di); }
  return c; }
float drops(vec3 p,vec3 n,out vec3 dn){ dn=vec3(0.); vec3 a=abs(n); vec2 q=a.y>.6?p.xz:(a.x>.5?p.zy:p.xy); q*=46.; vec2 i=floor(q),f=fract(q)-.5; float h=h21(i); vec2 o=(vec2(h,fract(h*37.))-.5)*.55; float r=.12+.24*fract(h*91.); vec2 e=f-o; float d=length(e); float m=smoothstep(r,r*.75,d)*step(.42,h); dn=vec3(e.x,0.,e.y)*m*2.6; return m; }`;
const PV='attribute vec4 aCar; varying vec3 vO; varying vec3 vON; flat varying vec4 vCar; varying vec2 vAo;';
const V0='vO=position; vON=normal; vCar=aCar; vAo=uv;';
// odbicie otoczenia "przeplywajace" po lakierze + swiatla latarni noca
const FLOW=/* glsl */`{ vec3 Vw=normalize(wPos-cameraPosition); vec3 nw=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 rw=reflect(Vw,nw); float s=vCar.w; float low=smoothstep(-.10,.02,rw.y)*(1.-smoothstep(.10,.34,rw.y)); float az=atan(rw.x,rw.z)*3.; float fr=.04+.96*pow(1.-max(dot(-Vw,nw),0.),5.);

  #ifndef PROBE
  float b=texture2D(uNoise,vec2(az*.11+s*.013,.3)).b; outgoingLight*=mix(1.,.62+.76*b,low*.8);
  #endif
 
  if(uNight>.5){ float t=7.2/max(rw.y,.03); float zz=wPos.z*0.+dot(rw.xz,vec2(sin(vHead),cos(vHead)))*t+s; float P=36.; float d=abs(mod(zz+P*.5,P)-P*.5); float xx=dot(rw.xz,vec2(cos(vHead),-sin(vHead)))*t; float hit=step(.04,rw.y)*exp(-d*d*.10)*exp(-pow(abs(abs(xx)-4.5),2.)*.10); hit*=clamp(1.3-fwidth(zz)*.12,0.,1.); outgoingLight+=vec3(1.,.70,.40)*hit*(fr*7.+.16)*GLOSS; 

    #ifndef PROBE
    float k=floor(zz/54.); float hh=h11(k+3.); vec3 nc=mix(.55+.45*cos(6.283*(hh+vec3(0.,.33,.67))),vec3(1.,.12,.45),step(.6,hh)); float side=smoothstep(.0,.12,rw.y)*(1.-smoothstep(.25,.6,rw.y)); outgoingLight+=nc*side*(fr*1.2+.02)*GLOSS*(.4+.6*sin(zz*.35)*sin(zz*.11));
    #endif
 } }`;
// swiatlo neonu pod autem i plomienia z wydechu na nadwoziu (tylko auto gracza)
const GLOW=/* glsl */`if(vCar.y<.5&&vCar.x<1.&&uGlow.x+uGlow.y>.001){ float dn=smoothstep(.50,.02,vO.y); vec3 nc=mix(vec3(.62,.07,1.),vec3(.06,.26,1.),smoothstep(-1.5,1.3,vO.z)); outgoingLight+=uGlow.x*nc*dn*dn*(.22+.78*max(-vON.y,0.))*(diffuseColor.rgb*2.5+.035)*1.5; vec3 fq=vec3(abs(vO.x)-.42,vO.y-.44,vO.z+2.42); outgoingLight+=uFire*max(.25-vON.z*.75,0.)*smoothstep(-1.0,-1.7,vO.z)/(1.+7.*dot(fq,fq))*(diffuseColor.rgb*2.2+.03)*1.5; }`;
const aoF=(k)=>`float aoT=vAo.x>=0.?texture2D(tAo,vAo).r:1.; aoT=mix(1.,aoT,${k}); aoT*=smoothstep(-.12,.42,vO.y+.10*max(vON.y,0.)+.05)*.55+.45; reflectedLight.indirectDiffuse*=aoT; reflectedLight.indirectSpecular*=mix(1.,aoT,.75);
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect*=mix(1.,aoT,.6);
#endif
`;
export async function makeCars(scene,Q,playerColor,nRiv){
  const {L:L0,ao}=await load();const L=L0,LB=Q.lvl>1?second(L0):null,LC=second(L0,1).map(q=>({...q,rim:null,exh:exhaust()})),LS=[L0[0],L0[1],{...L0[2],neon:LC[2].neon}]; const uCock={value:0};const u0={tNum:{value:numbers()},tAo:{value:ao}}; const wet=()=>G.uWet.value>.5;
  const mk=(mask,probe)=>{ const PR=probe?'\n#define PROBE\n':'\n'; const u={...u0,uCock:mask===0?uCock:{value:0}};
    const P=(p,o={},phys=false)=>patch(new (phys?THREE.MeshPhysicalMaterial:THREE.MeshStandardMaterial)(p),{mask,vc:true,probe,u,pv:PV+'varying float vHead;',v0:V0+'vHead=atan(instanceMatrix[2].x,instanceMatrix[2].z);',ao:aoF('.9'),...o,pf:PR+(o.pf||DEC+'\n#define GLOSS '+(o.gloss??'1.')+'\n'),end:(o.end||'')+(o.flow===false?'':FLOW)+GLOW});
    const carb=`vec3 q3=vO*62.; vec2 cq=abs(vON.y)>.6?q3.xz:(abs(vON.x)>.6?q3.zy:q3.xy); vec2 ci=floor(cq); float ck=mod(ci.x+ci.y,2.); vec2 cf=fract(cq); float wv=ck>.5?abs(cf.x-.5):abs(cf.y-.5); float cfd=clamp(1.-length(fwidth(cq))*.7,0.,1.); diffuseColor.rgb=vec3(.016)+vec3(.022)*mix(.5,(1.-wv*2.)*(.6+.4*ck),cfd);`;
    const M={
      paint:P({color:0xffffff,roughness:.45,metalness:.0,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.15,ior:1.5,specularIntensity:.45},{flow:true,lp:'material.clearcoat*=(1.-vGr); ',map:`if(uCock>.5&&vO.z<1.5) discard; diffuseColor.rgb=livery(vColor.rgb);`,rough:'roughnessFactor=mix(mix(roughnessFactor,.30,gCarb),.95,vGr*.7);',
        nrm:mask===0?`if(gCarb>.5) normal=normalize(normal+mat3(viewMatrix)*(mat3(cos(vHead),0.,-sin(vHead),0.,1.,0.,sin(vHead),0.,cos(vHead))*cDn)); vec3 dn; float dm=0.; if(uWet>.5){ dm=drops(vO,vON,dn); normal=normalize(normal+mat3(viewMatrix)*dn*.55*uRain); }`:'if(gCarb>.5) normal=normalize(normal+mat3(viewMatrix)*cDn);',pf:DEC+'\n#define GLOSS 1.\n',ao:aoF('.9')},true),
      carbon:P({roughness:.34,metalness:.0,envMapIntensity:.95},{map:'if(uCock>.5&&vO.z<1.5) discard; '+carb,gloss:'.5'}),
      black:P({color:0x0a0a0b,roughness:.62},{flow:false}),
      neon:P({color:0x08080a,roughness:.3,emissive:0xffffff},{flow:false,emi:'totalEmissiveRadiance=vCar.y<.5&&vCar.x<1.?uGlow.x*mix(vec3(3.4,.35,6.),vec3(.35,1.5,6.),smoothstep(-1.4,1.2,vO.z)):vec3(0.);'}),
      paint2:P({color:0x0d0e10,roughness:.25},{gloss:'.6'}),
      glass:P({color:0x050607,roughness:.03,transparent:true,opacity:.62,metalness:0,envMapIntensity:1.25},{gloss:'.8',map:`float ban=step(.985,vO.y+step(vO.z,.0)*-1.)*step(.1,vO.z)*step(vON.y*0.+abs(vO.x),.70); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.01),ban); float gA=mix(.52,.96,ban);`,end:`{ float f=pow(1.-max(dot(normalize(vViewPosition),normal),0.),4.); diffuseColor.a=clamp(gA+f*.5+dot(reflectedLight.indirectSpecular+reflectedLight.directSpecular,vec3(.33))*.8,0.,1.); outgoingLight/=max(diffuseColor.a,.3)*.9+.1; }`}),
      exh:P({color:0x9a9894,roughness:.24,metalness:.92,envMapIntensity:1.25},{flow:false,map:`vec2 pc=vec2(abs(vO.x)-.42,vO.y-.44); float pr=length(pc),pd=vO.z+2.15,pin=max(step(dot(pc,vec2(vON.x*sign(vO.x),vON.y)),-.3*pr),step(pr,.0665)),pk=step(.094,pr); vec3 st=vec3(.46,.44,.42),hc=mix(st,vec3(.66,.43,.15),smoothstep(.004,.03,pd)); hc=mix(hc,vec3(.36,.13,.40),smoothstep(.045,.075,pd)); hc=mix(hc,vec3(.09,.18,.48),smoothstep(.08,.115,pd)); hc=mix(hc,st*.8,smoothstep(.135,.19,pd)); hc=mix(hc,mix(vec3(.13,.115,.10),vec3(.003),smoothstep(0.,.055,pd)),pin); diffuseColor.rgb=mix(hc,vec3(.018),pk);`,rough:'roughnessFactor=mix(mix(roughnessFactor,.85,pin),.55,pk);',emi:'totalEmissiveRadiance+=uFire*pin*smoothstep(.17,.02,pd)*1.1;'}),
      mirror:P({color:0x9aa0a4,roughness:.06,metalness:1}),
      rim:P({color:0x16171a,roughness:.30,metalness:.75},{}), tow:P({color:0x9a0806,roughness:.5},{flow:false}),
      driver:P({color:0xb9b9b6,roughness:.18},{gloss:'.4',map:'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.35,.02,.02),step(.045,abs(vO.x-.36))*step(abs(vO.x-.36),.075));'}), visor:P({color:0x0c0d12,roughness:.05,metalness:.6}), suit:P({color:0x1b1d22,roughness:.9},{flow:false}), cage:P({color:0x1c1d1f,roughness:.5},{flow:false}),
      head:P({color:0x2a2c2e,roughness:.12,metalness:.3,emissive:0xffffff},{flow:false,emi:'totalEmissiveRadiance=vec3(1.,.97,.90)*uHead*(.55+.45*step(.35,fract(abs(vO.x)*24.)));',pf:DEC+' uniform float uHead;\n#define GLOSS 1.\n'}),
      tail:P({color:0x200202,roughness:.2,emissive:0xffffff},{flow:false,emi:'totalEmissiveRadiance=vec3(1.,.025,.012)*(vAo.x>-1.5?uTail+vCar.z*9.:vAo.x<-3.5?.08*uTail+vCar.z*.3:vAo.x<-2.5?.45+uTail*.55+vCar.z*8.:.02+vCar.z*15.);/* auto gracza: gorna listwa swieci zawsze, dolna tylko przy hamowaniu */',pf:DEC+' uniform float uTail;\n#define GLOSS 1.\n'}),
      rain:P({color:0x200202,emissive:0xffffff},{flow:false,emi:'totalEmissiveRadiance=vec3(1.,.02,.01)*uWet*step(.5,fract(uTime*3.7+vCar.x*.37))*14.;'}),
    };
    {const o=M.paint.onBeforeCompile;M.paint.onBeforeCompile=s=>{o(s);s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','');};}
    M.wiper=M.black; for(const k of['head','tail']){const o=M[k].onBeforeCompile;M[k].onBeforeCompile=s=>{o(s);s.uniforms.uHead=uHead;s.uniforms.uTail=uTail;};}
    return M;
  };
  const uHead={value:3},uTail={value:.5};
  const wm=(mask)=>({
    tyre:patch(new THREE.MeshStandardMaterial({color:0x0b0b0c,roughness:.82}),{mask,vc:true,pv:'varying vec3 vO;',v0:'vO=position;',pf:'varying vec3 vO;',map:`float r=length(vO.yz); float side=smoothstep(.118,.128,abs(vO.x)); float band=smoothstep(.330,.332,r)*(1.-smoothstep(.340,.342,r))*side; float an=atan(vO.y,vO.z); band*=step(.16,abs(fract(an/6.2832*2.)-.5)); float ax=abs(vO.x),am=an*.384; float gn=texture2D(uNoise,vec2(vO.x*3.,am*.35)).b; float gv=0.; if(uWet>.5){ float ch=abs(fract((am-ax*.9)/.085)-.5)*.085; gv=max(smoothstep(.0075,.005,ch)*step(.018,ax),max(smoothstep(.006,.004,abs(ax-.052)),smoothstep(.006,.004,ax)))*(1.-side); } else { gv=smoothstep(.62,.78,gn)*.35*(1.-side); } vec3 rub=mix(vec3(.016,.016,.017),vec3(.030,.029,.028),(1.-side)*gn*(1.-uWet)); diffuseColor.rgb=mix(rub*(1.+.5*sin(r*900.)*side*.3)*(1.-.75*gv),vec3(.42,.28,.02),band);`,rough:'roughnessFactor=mix(.86,.5,uWet*.6+side*.2)+.1*gv;',}),
    rim:patch(new THREE.MeshStandardMaterial({color:0x1a1b1e,metalness:.85,roughness:.32}),{mask,vc:true,pv:'varying vec3 vO;',v0:'vO=position;',pf:'varying vec3 vO;',map:'float r=length(vO.yz); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.41,.43),smoothstep(.283,.287,r)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.45,.24,.03),smoothstep(.040,.036,r));'}),
    disc:patch(new THREE.MeshStandardMaterial({color:0x4a4744,metalness:.8,roughness:.4}),{mask,vc:true,pv:'attribute float aHt; varying float vHt; varying vec3 vO;',v0:'vO=position; vHt=aHt;',pf:'varying vec3 vO; varying float vHt;',map:'{ float r=length(vO.yz),an=atan(vO.y,vO.z); vec2 hq=vec2((fract(an*3.82+floor(r*42.)*.5)-.5)*r*.262,(fract(r*42.)-.5)*.0238); diffuseColor.rgb*=1.-.85*smoothstep(.0052,.0036,length(hq)); }',emi:'{ float r=length(vO.yz); float t=vHt*smoothstep(.085,.16,r)*(.75+.25*sin(r*180.)); totalEmissiveRadiance+=vec3(1.,.20,.025)*t*t*5.+vec3(.55,.03,.0)*t*1.2; }'}),
    cal:patch(new THREE.MeshStandardMaterial({color:0x8a0705,roughness:.4}),{mask,vc:true}),
  });
  for(const k in wm){} const uBrk={value:0};
  // opona-slick (tokarka)
  const tg=(()=>{const p=[[.285,-.128],[.300,-.142],[.340,-.146],[.368,-.140],[.381,-.120],[.384,-.09],[.384,.09],[.381,.120],[.368,.140],[.340,.146],[.300,.142],[.285,.128]].map(a=>new THREE.Vector2(a[0],a[1]));const g=new THREE.LatheGeometry(p,40);g.rotateZ(-Math.PI/2);return g;})();
  const blurG=new THREE.CircleGeometry(.286,28);blurG.rotateY(Math.PI/2);blurG.translate(.128,0,0);
  const bt=canvasTex(256,256,(c)=>{const im=c.createImageData(256,256);for(let y=0;y<256;y++)for(let x=0;x<256;x++){const r=Math.hypot(x-127.5,y-127.5)/128;let l=.09+.05*Math.sin(r*22)+.09*clamp((r-.84)*9,0,1)*2;l+=r<.14?.10:0;const i=(y*256+x)*4;im.data[i]=im.data[i+1]=im.data[i+2]=l*255;im.data[i+3]=r<1?(r<.13?60:215):0;}c.putImageData(im,0,0);});
  const T=new THREE.Object3D(),mt=new THREE.Matrix4(),m2=new THREE.Matrix4(),qq=new THREE.Quaternion(),ee=new THREE.Euler(),sc1=new THREE.Vector3(1,1,1),v3=new THREE.Vector3();
  class Set{ // zestaw instancji jednego LOD
    constructor(lv,max,mask,wheelsLv,shadow,probe=false,L=L0){this.max=max;this.car=new THREE.InstancedBufferAttribute(new Float32Array(max*4),4);this.car.setUsage(THREE.DynamicDrawUsage);this.im=new THREE.InstancedBufferAttribute(new Float32Array(max*16),16);this.im.setUsage(THREE.DynamicDrawUsage);this.col=new THREE.InstancedBufferAttribute(new Float32Array(max*3),3);this.parts={};this.M=mk(mask,probe);this.grp=new THREE.Group();
      for(const k in L[lv]){if(k.startsWith('w_')||!L[lv][k])continue;const g=L[lv][k].clone();g.setAttribute('aCar',this.car);const m=new THREE.InstancedMesh(g,this.M[k]||this.M.black,max);m.instanceMatrix=this.im;if(k==='paint')m.instanceColor=this.col;m.frustumCulled=false;m.castShadow=shadow&&['paint','carbon','black'].includes(k);m.receiveShadow=lv<2;if(k==='glass')m.renderOrder=8;this.parts[k]=m;this.grp.add(m);}
      this.W=wm(mask);this.wi=new THREE.InstancedBufferAttribute(new Float32Array(max*64),16);this.wi.setUsage(THREE.DynamicDrawUsage);this.wh=[];
      const add=(g,m,n)=>{const q=new THREE.InstancedMesh(g,m,max*4);q.instanceMatrix=this.wi;q.frustumCulled=false;q.castShadow=shadow&&n==='tyre';q.receiveShadow=lv<2;this.wh.push(q);this.grp.add(q);return q;};
      add(tg,this.W.tyre,'tyre');if(L[wheelsLv].w_rim)add(L[wheelsLv].w_rim,this.W.rim,'rim');if(lv<2){this.ht=new THREE.InstancedBufferAttribute(new Float32Array(max*4),1);this.ht.setUsage(THREE.DynamicDrawUsage);const dg=L[lv].w_disc.clone();dg.setAttribute('aHt',this.ht);add(dg,this.W.disc);this.ci=new THREE.InstancedBufferAttribute(new Float32Array(max*64),16);const c=add(L[lv].w_caliper,this.W.cal);c.instanceMatrix=this.ci;}
      this.bm=keepMask(new THREE.MeshStandardMaterial({map:bt,transparent:true,metalness:.6,roughness:.35,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));this.bl=add(blurG,this.bm);this.bl.renderOrder=3;this.bl.castShadow=false;
      this.n=0;scene.add(this.grp);}
    begin(){this.n=0;}
    push(c){if(this.n>=this.max)return;const i=this.n++;c.mat.toArray(this.im.array,i*16);this.car.array.set([c.num+Math.min(.94,c.dirt*.94),c.liv,c.brake,c.s%100000],i*4);this.col.array.set([c.color.r,c.color.g,c.color.b],i*3);if(this.ht)for(let w=0;w<4;w++)this.ht.array[i*4+w]=c.heat*(w<2?1:.62);
      for(let w=0;w<4;w++){const p=WHEELS[w],sd=w%2?-1:1;ee.set(0,(w<2?c.steer:0)+(sd<0?Math.PI:0),0,'YXZ');ee.x=0;qq.setFromEuler(ee);v3.set(p[0],p[1]+c.susp[w],p[2]);mt.compose(v3,qq,sc1);m2.multiplyMatrices(c.mat,mt);if(this.ci)m2.toArray(this.ci.array,(i*4+w)*16);mt.makeRotationX(sd*c.spin);m2.multiply(mt);m2.toArray(this.wi.array,(i*4+w)*16);}}
    end(){/* pusty zestaw nie kosztuje ani jednego rysowania */ this.grp.visible=this.n>0;if(!this.n)return;for(const k in this.parts)this.parts[k].count=this.n;for(const w of this.wh)w.count=this.n*4;this.im.needsUpdate=this.car.needsUpdate=this.wi.needsUpdate=this.col.needsUpdate=true;if(this.ci)this.ci.needsUpdate=true;if(this.ht)this.ht.needsUpdate=true;}
    layers(l,on){this.grp.traverse(o=>on?o.layers.enable(l):o.layers.disable(l));}
  }
  const pl=Q.lvl>0?0:1,player=new Set(pl,1,0,pl,false,Q.lvl>1,LC),near=new Set(1,nRiv+1,.10,1,false,Q.lvl>1),far=new Set(2,nRiv+1,.10,2,true);
  // LOD2 rysuje takze cienie i odbicia/lusterka
  const cast=new Set(2,nRiv,0,2,true,false,LS),castP=new Set(2,1,0,2,true,false,LC)/* gracz ma inne skrzydlo, wiec tez wlasny cien i odbicie */,near2=LB&&Q.lvl>0?new Set(1,nRiv+1,.10,1,false,Q.lvl>1,LB):null,far2=LB&&Q.lvl>1?new Set(2,nRiv+1,.10,2,false,false,LB):null;for(const s of[cast,castP])s.grp.traverse(o=>{if(o.isMesh){o.layers.set(1);o.layers.enable(3);o.castShadow=['paint','carbon','black','paint2'].some(k=>(k!=='paint2'||s===castP)&&s.parts[k]===o)||o===s.wh[0];}});for(const f of[far,far2])f?.grp.traverse(o=>{if(o.isMesh)o.castShadow=false;});
  // plama AO pod autem
  const bt2=canvasTex(128,256,(c,w,h)=>{const im=c.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=Math.max(Math.abs(x/w-.5)-.24,0)/.26,dy=Math.max(Math.abs(y/h-.5)-.34,0)/.16;const a=Math.pow(clamp(1-Math.hypot(dx,dy),0,1),1.6);im.data[(y*w+x)*4+3]=a*255;}c.putImageData(im,0,0);},{srgb:false});
  const bg=new THREE.PlaneGeometry(3.3,6.0);bg.rotateX(-Math.PI/2);const blob=new THREE.InstancedMesh(bg,keepMask(new THREE.MeshBasicMaterial({map:bt2,color:0,opacity:.88,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),nRiv+1);blob.frustumCulled=false;blob.renderOrder=1;blob.layers.enable(2);scene.add(blob);
  return {uCock,player,near,far,near2,far2,cast,castP,blob,uHead,uTail,uBrk,RIV,L};
}
export function newCar(o){return Object.assign({mat:new THREE.Matrix4(),num:0,liv:0,brake:0,heat:0,dirt:0,body:0,s:0,color:new THREE.Color(),steer:0,spin:0,susp:[0,0,0,0]},o);}
