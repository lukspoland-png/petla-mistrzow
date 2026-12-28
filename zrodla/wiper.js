// Wycieraczka auta gracza: os siedzi na podszybiu pod szyba, ramie i pioro ida po prawdziwym ksztalcie szyby; ten sam ruch zbiera krople (post.js)
import * as THREE from 'three';
import {patch,clamp,lerp} from './core.js';
// wysokosc szyby (uklad auta, m), dopasowana do siatki auta: blad do 3,5 mm; ten sam wzor jest w post.js
const gy=(x,z)=>1.1912-.1943*z-.0186*z*z+x*x*(-.051-.0863*z+.0798*z*z);
// os (szyba konczy sie na z=1,62), kat spoczynku i konca (od +x), zasieg piora, skala wzdluz szyby
export const W0={x:.30,z:1.69,A0:2.84,A1:1.217,R0:.17,R1:1.09,SL:1.026};
// ramie wysuwa sie w srodku ruchu (jak w autach z jedna wycieraczka): siega gory i prawego brzegu, a w spoczynku miesci sie nisko na szybie; u=0 dol, 1 koniec; to samo w post.js
const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};export const ext=u=>.27*ss(0,.36,u)-.13*ss(.40,1,u);
const N=15,H=10,base=x=>1.625-.37*x*x; // dolna krawedz szyby
const box=(ix,o,n)=>{for(let i=0;i<n-1;i++)for(let k=0;k<4;k++){const a=o+i*4+k,c=o+i*4+(k+1)%4;ix.push(a,a+4,c,c,a+4,c+4);}for(const e of[0,n-1]){const q=o+e*4;ix.push(q,q+1,q+2,q,q+2,q+3);}};
export class Wiper{
  constructor(){this.t=0;this.T=1.2;this.C=1.9;this.gap=.7;this.n=1;this.on=false;this.x=0;this.dx=0;const g=this.g=new THREE.BufferGeometry(),ix=[];this.p=new Float32Array((N*8+H*2+1)*3);box(ix,0,N);box(ix,N*4,N);
    /* nakretka osi: stoi w miejscu */{const o=N*8;for(let i=0;i<H;i++){const j=(i+1)%H;ix.push(o+i,o+j,o+H+i,o+j,o+H+j,o+H+i,o+H+i,o+H+j,o+2*H);const a=i/H*6.2832,y=gy(W0.x,W0.z);for(const[k,r,h]of[[0,.026,-.03],[H,.021,.030]])this.p.set([W0.x+Math.cos(a)*r,y+h+(k?.012:0),W0.z+Math.sin(a)*r],(o+k+i)*3);}this.p.set([W0.x,gy(W0.x,W0.z)+.050,W0.z],(o+2*H)*3);}
    g.setAttribute('position',new THREE.BufferAttribute(this.p,3).setUsage(THREE.DynamicDrawUsage));g.setIndex(ix);const mt=(c,r)=>patch(new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:.2,side:2}),{mask:0});this.m=new THREE.Mesh(g,mt(0x0b0b0d,.42));this.m.matrixAutoUpdate=false;this.m.frustumCulled=false;
    // podszybie z uszczelka: ciemny pas pod dolna krawedzia szyby, widoczny tylko z kokpitu
    {const p=[],q=[],M=34;for(let i=0;i<=M;i++){const x=lerp(-1.02,1.02,i/M),b=base(x),k=clamp((Math.abs(x)-.30)/.62,0,1),dn=.125*k*k*(3-2*k);/* ku slupkom schodzi do deski */for(const[z,h]of[[b-.012,-.10],[b-.012,-.001],[b+.004,.003],[b+.03,-.006],[b+.17,-.012]])p.push(x,gy(clamp(x,-.8,.8),z)+h-dn,z);}for(let i=0;i<M;i++)for(let k=0;k<4;k++){const a=i*5+k;q.push(a,a+5,a+1,a+1,a+5,a+6);}const c=new THREE.BufferGeometry();c.setAttribute('position',new THREE.Float32BufferAttribute(p,3));c.setIndex(q);c.computeVertexNormals();this.cowl=new THREE.Mesh(c,mt(0x17171b,.8));this.cowl.matrixAutoUpdate=false;this.cowl.frustumCulled=false;}
    this.H=new THREE.Matrix3();this.E=new THREE.Vector3();this.P=new THREE.Vector4(-1,1,1,0);this.inv=new THREE.Matrix4();this.a=new THREE.Vector3();this.shape();}
  /** rain 0..1, v m/s; w suchej jezdzie pioro lezy na dole */
  step(dt,rain,v){const want=rain>.05;if(want||this.t>0){this.on=true;this.t+=dt;if(this.t>=this.C){this.t=want?this.t-this.C:0;this.n=(this.n+1)%64;this.gap=this.C-this.T;/* tempo zmienia sie tylko na dole */const k=clamp(v/65,0,1);this.T=rain>.6?lerp(1.25,1.05,k):lerp(1.5,1.3,k);this.C=this.T+(rain>.6?lerp(.95,.75,k):lerp(2.6,1.9,k));if(this.t>this.C)this.t=0;}}else this.on=false;
    const f=this.t<this.T?this.t/this.T:0,x=.5-.5*Math.cos(f*6.28318);this.dx=dt>0?Math.abs(x-this.x)/dt:0;if(x!==this.x){this.x=x;this.shape();}}
  shape(){const w0=W0,E=ext(this.x),a=lerp(w0.A0,w0.A1,this.x),c=Math.cos(a),s=Math.sin(a),p=this.p;let o=0;for(const b of[0,1])for(let i=0;i<N;i++){const u=i/(N-1),r=b?lerp(w0.R0,w0.R1,u)+E:lerp(0,.66+E,u),w=b?.0055:lerp(.015,.007,u),h0=b?.003:lerp(.014,.015,u)+.006*Math.sin(u*3.14),h1=h0+(b?.013:.011);for(const[q,h]of[[-1,h0],[1,h0],[1,h1],[-1,h1]]){const x=w0.x+c*r-s*q*w,z=w0.z-(s*r+c*q*w)/w0.SL;p[o++]=x;p[o++]=gy(x,z)+h;p[o++]=z;}}this.g.attributes.position.needsUpdate=true;this.g.computeVertexNormals();}
  /** dla shadera: punkt ekranu -> kierunek patrzenia w ukladzie auta, polozenie oka i chwila ruchu piora */
  project(cam,car){const e=cam.matrixWorld.elements,i=this.inv.copy(car).invert(),t=Math.tan(cam.fov*Math.PI/360),ta=t*cam.aspect,q=(k,s)=>this.a.set(e[k]*s,e[k+1]*s,e[k+2]*s).transformDirection(i).toArray();const R=q(0,1),U=q(4,1),F=q(8,-1);this.E.set(e[12],e[13],e[14]).applyMatrix4(i);
    const m=[0,1,2].map(k=>[2*ta*R[k],2*t*U[k],F[k]-ta*R[k]-t*U[k]]);this.H.set(...m[0],...m[1],...m[2]);this.P.set(this.on?this.t:-1,this.T,this.gap,this.n);}
}
