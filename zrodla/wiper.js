// Wycieraczka auta gracza: pantograf. Dwa rownolegle ramiona z podszybia trzymaja pioro przegubami, wiec stoi ono pionowo i jezdzi z boku na bok; ten sam ruch zbiera krople (post.js)
import * as THREE from 'three';
import {patch,clamp,lerp} from './core.js';
// wysokosc szyby (uklad auta, m), dopasowana do siatki auta: blad do 3,5 mm; ten sam wzor jest w post.js
const gy=(x,z)=>1.1912-.1943*z-.0186*z*z+x*x*(-.051-.0863*z+.0798*z*z);
/* Uklad na szybie: x auta i s=(1,69-z)*1,026, czyli droga w gore szyby. Pioro: x od -X do X (na wysokosci S1), s od S0 do S1, przy bokach pochylone wzdluz slupkow (K, najwyzej 1,6 stopnia) i podniesione o LF, bo tam szyba siega wyzej. Te same liczby sa w wiped() w post.js.
   PV: polowa rozstawu osi ramion (i przegubow na piorze), JS: wysokosc przegubow. Ramiona musza sie wydluzac przy bokach (wysuw z krzywki w piascie), inaczej pioro zjezdzaloby przy slupkach pod deske, a srodek szyby zostawal mokry. */
export const W0={X:.68,S0:.35,S1:1.41,K:.04,LF:.045,PV:.075,PS:.01,JS:.60,z0:1.69,SL:1.026};
const N=17,M=9,H=10,BARS=[N,N,M,M,M,M,M],PINS=4,base=x=>1.625-.37*x*x; // dolna krawedz szyby
const box=(ix,o,n)=>{for(let i=0;i<n-1;i++)for(let k=0;k<4;k++){const a=o+i*4+k,c=o+i*4+(k+1)%4;ix.push(a,a+4,c,c,a+4,c+4);}for(const e of[0,n-1]){const q=o+e*4;ix.push(q,q+1,q+2,q,q+2,q+3);}};
export class Wiper{
  constructor(){this.t=0;this.T=1.2;this.C=1.9;this.gap=.7;this.n=1;this.on=false;this.x=0;this.dx=0;const g=this.g=new THREE.BufferGeometry(),ix=[];let o=0;for(const n of BARS){box(ix,o,n);o+=n*4;}for(let q=0;q<PINS;q++){for(let i=0;i<H;i++){const j=(i+1)%H;ix.push(o+i,o+j,o+H+i,o+j,o+H+j,o+H+i,o+H+i,o+H+j,o+2*H);}o+=2*H+1;}this.p=new Float32Array(o*3);
    g.setAttribute('position',new THREE.BufferAttribute(this.p,3).setUsage(THREE.DynamicDrawUsage));g.setIndex(ix);const mt=(c,r)=>patch(new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:.2,side:2}),{mask:0});this.m=new THREE.Mesh(g,mt(0x0b0b0d,.42));this.m.matrixAutoUpdate=false;this.m.frustumCulled=false;
    // podszybie z uszczelka: ciemny pas pod dolna krawedzia szyby, widoczny tylko z kokpitu
    {const p=[],q=[],M=34;for(let i=0;i<=M;i++){const x=lerp(-1.02,1.02,i/M),b=base(x),k=clamp((Math.abs(x)-.30)/.62,0,1),dn=.125*k*k*(3-2*k);/* ku slupkom schodzi do deski */for(const[z,h]of[[b-.012,-.10],[b-.012,-.001],[b+.004,.003],[b+.03,-.006],[b+.17,-.012]])p.push(x,gy(clamp(x,-.8,.8),z)+h-dn,z);}for(let i=0;i<M;i++)for(let k=0;k<4;k++){const a=i*5+k;q.push(a,a+5,a+1,a+1,a+5,a+6);}const c=new THREE.BufferGeometry();c.setAttribute('position',new THREE.Float32BufferAttribute(p,3));c.setIndex(q);c.computeVertexNormals();this.cowl=new THREE.Mesh(c,mt(0x17171b,.8));this.cowl.matrixAutoUpdate=false;this.cowl.frustumCulled=false;}
    this.H=new THREE.Matrix3();this.E=new THREE.Vector3();this.P=new THREE.Vector4(-1,1,1,0);this.inv=new THREE.Matrix4();this.a=new THREE.Vector3();this.shape();}
  /** rain 0..1, v m/s; w suchej jezdzie pioro lezy na dole */
  step(dt,rain,v){const want=rain>.05;if(want||this.t>0){this.on=true;this.t+=dt;if(this.t>=this.C){this.t=want?this.t-this.C:0;this.n=(this.n+1)%64;this.gap=this.C-this.T;/* tempo zmienia sie tylko na dole */const k=clamp(v/65,0,1);this.T=rain>.6?lerp(1.25,1.05,k):lerp(1.5,1.3,k);this.C=this.T+(rain>.6?lerp(.95,.75,k):lerp(2.6,1.9,k));if(this.t>this.C)this.t=0;}}else this.on=false;
    const f=this.t<this.T?this.t/this.T:0,x=.5-.5*Math.cos(f*6.28318);this.dx=dt>0?Math.abs(x-this.x)/dt:0;if(x!==this.x){this.x=x;this.shape();}}
  shape(){const w=W0,p=this.p,X=lerp(-w.X,w.X,this.x),up=w.LF*(X/w.X)**2,S0=w.S0+up,S1=w.S1+up,JS=w.JS+up,at=s=>X*(1+w.K*(w.S1-s)),J=at(JS),tl=Math.atan(w.K*X),jx=w.PV*Math.cos(tl),js=w.PV*Math.sin(tl);let o=0;/* listwa o koncach (x,s): szerokosc i wysokosc nad szyba na obu koncach */
    const bar=(n,x0,s0,x1,s1,w0,w1,h0,h1,t)=>{const dx=x1-x0,ds=s1-s0,l=Math.hypot(dx,ds),nx=-ds/l,ns=dx/l;for(let i=0;i<n;i++){const u=i/(n-1),W=lerp(w0,w1,u),h=lerp(h0,h1,u);for(const[q,k]of[[-1,h],[1,h],[1,h+t],[-1,h+t]]){const x=x0+dx*u+nx*q*W,z=w.z0-(s0+ds*u+ns*q*W)/w.SL;p[o++]=x;p[o++]=gy(x,z)+k;p[o++]=z;}}};
    bar(N,at(S0),S0,at(S1),S1,.0055,.0055,.007,.007,.010);/* guma, 7 mm nad wzorem szyby, bo wzor myli sie do 5 mm; o tyle samo podniesiona jest szyba w glass() */bar(N,at(S0+.10),S0+.10,at(S1-.10),S1-.10,.0085,.0085,.016,.016,.009);/* listwa dociskowa */
    bar(M,J-jx*1.27,JS-js*1.27,J+jx*1.27,JS+js*1.27,.012,.012,.024,.024,.010);/* lacznik z przegubami */
    for(const k of[-1,1]){const a=k*w.PV,ex=J+k*jx,es=JS+k*js,S=.50/Math.hypot(ex-a,es-w.PS);bar(M,a,w.PS,lerp(a,ex,S),lerp(w.PS,es,S),.0135,.0115,.022,.036,.013);/* tuleja */bar(M,lerp(a,ex,.25),lerp(w.PS,es,.25),ex,es,.0075,.0075,.033,.034,.008);/* wysuwany pret */}
    /* sworznie: dwie osie w podszybiu i dwa przeguby na laczniku */for(const[x,s,r,h0,h1]of[[-w.PV,w.PS,.026,-.03,.040],[w.PV,w.PS,.026,-.03,.040],[J-jx,JS-js,.015,.022,.047],[J+jx,JS+js,.015,.022,.047]]){const z=w.z0-s/w.SL,y=gy(x,z);for(const[R,h]of[[r,h0],[r*.82,h1]])for(let i=0;i<H;i++){const a=i/H*6.2832;p[o++]=x+Math.cos(a)*R;p[o++]=y+h;p[o++]=z+Math.sin(a)*R;}p[o++]=x;p[o++]=y+h1+.006;p[o++]=z;}
    this.g.attributes.position.needsUpdate=true;this.g.computeVertexNormals();}
  /** dla shadera: punkt ekranu -> kierunek patrzenia w ukladzie auta, polozenie oka i chwila ruchu piora */
  project(cam,car){const e=cam.matrixWorld.elements,i=this.inv.copy(car).invert(),t=Math.tan(cam.fov*Math.PI/360),ta=t*cam.aspect,q=(k,s)=>this.a.set(e[k]*s,e[k+1]*s,e[k+2]*s).transformDirection(i).toArray();const R=q(0,1),U=q(4,1),F=q(8,-1);this.E.set(e[12],e[13],e[14]).applyMatrix4(i);
    const m=[0,1,2].map(k=>[2*ta*R[k],2*t*U[k],F[k]-ta*R[k]-t*U[k]]);this.H.set(...m[0],...m[1],...m[2]);this.P.set(this.on?this.t:-1,this.T,this.gap,this.n);}
}
