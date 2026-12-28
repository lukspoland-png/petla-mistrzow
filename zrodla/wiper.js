// Wycieraczka auta gracza: ramie i pioro ida po prawdziwym ksztalcie szyby; ten sam ruch zbiera krople (post.js)
import * as THREE from 'three';
import {patch,clamp,lerp} from './core.js';
// wysokosc szyby (uklad auta, m), dopasowana do siatki auta: blad do 3,5 mm
const gy=(x,z)=>1.1912-.1943*z-.0186*z*z+x*x*(-.051-.0863*z+.0798*z*z);
export const PIV={x:.10,z:1.50},A0=2.97,A1=.50,R0=.25,R1=.84; // os, kat spoczynku i konca (od +x), zasieg piora
const Y0=gy(PIV.x,PIV.z),SL=Math.hypot(1,(gy(PIV.x,.6)-Y0)/.9),VZ=-1/SL,VY=(gy(PIV.x,.6)-Y0)/.9/SL; // plaszczyzna robocza: u=+x, v=w gore szyby
const N=13;
export class Wiper{
  constructor(){this.t=0;this.T=1.3;this.C=1.3;this.on=false;this.x=0;this.dx=0;const g=this.g=new THREE.BufferGeometry(),ix=[];this.p=new Float32Array(N*2*4*3);for(let b=0;b<2;b++)for(let i=0;i<N-1;i++)for(let k=0;k<4;k++){const o=(b*N+i)*4,a=o+k,c=o+(k+1)%4;ix.push(a,a+4,c,c,a+4,c+4);}for(const b of[0,1])for(const e of[0,N-1]){const o=(b*N+e)*4;ix.push(o,o+1,o+2,o,o+2,o+3);}
    g.setAttribute('position',new THREE.BufferAttribute(this.p,3).setUsage(THREE.DynamicDrawUsage));g.setIndex(ix);this.m=new THREE.Mesh(g,patch(new THREE.MeshStandardMaterial({color:0x0b0b0d,roughness:.42,metalness:.2,side:2}),{mask:0}));this.m.matrixAutoUpdate=false;this.m.frustumCulled=false;this.H=new THREE.Matrix3();this.P=new THREE.Vector4();this.inv=new THREE.Matrix4();this.a=new THREE.Vector3();this.shape();}
  /** rain 0..1, v m/s; w suchej jezdzie pioro lezy na dole */
  step(dt,rain,v){const want=rain>.05;if(want||this.t>0){this.on=true;this.t+=dt;if(this.t>=this.C){this.t=want?this.t-this.C:0;/* tempo zmienia sie tylko na dole */const k=clamp(v/65,0,1);this.T=rain>.6?lerp(1.30,.86,k):lerp(1.7,1.35,k);this.C=this.T+(rain>.6?0:lerp(3.4,2.2,k));if(this.t>this.C)this.t=0;}}else this.on=false;
    const f=this.t<this.T?this.t/this.T:0,x=.5-.5*Math.cos(f*6.28318);this.dx=dt>0?Math.abs(x-this.x)/dt:0;if(x!==this.x){this.x=x;this.shape();}}
  shape(){const a=lerp(A0,A1,this.x),c=Math.cos(a),s=Math.sin(a),p=this.p;let o=0;for(const b of[0,1])for(let i=0;i<N;i++){const u=i/(N-1),r=b?lerp(R0,R1,u):lerp(-.015,.56,u),w=b?.0045:lerp(.013,.007,u),h0=b?.006:.026-.004*u+.012*Math.sin(u*3.14),h1=h0+(b?.017:.011);for(const[q,h]of[[-1,h0],[1,h0],[1,h1],[-1,h1]]){const U=c*r-s*q*w,V=s*r+c*q*w,x=PIV.x+U,z=PIV.z+V*VZ;p[o++]=x;p[o++]=gy(x,z)+h;p[o++]=z;}}this.g.attributes.position.needsUpdate=true;this.g.computeVertexNormals();}
  /** punkt ekranu -> miejsce na szybie (m od osi): macierz 3x3 dla shadera */
  project(cam,car){const e=cam.matrixWorld.elements,i=this.inv.copy(car).invert(),t=Math.tan(cam.fov*Math.PI/360),q=(k,s)=>this.a.set(e[k]*s,e[k+1]*s,e[k+2]*s).transformDirection(i).toArray();const R=q(0,1),U=q(4,1),F=q(8,-1);const C=this.a.set(e[12],e[13],e[14]).applyMatrix4(i);const ta=t*cam.aspect;
    const col=[R.map(v=>2*ta*v),U.map(v=>2*t*v),F.map((v,k)=>v-ta*R[k]-t*U[k])];/* d=col0*u+col1*v+col2 */const n=[0,-VZ,VY];/* normalna do u=(1,0,0), v=(0,VY,VZ) */const D=[C.x-PIV.x,C.y-Y0,C.z-PIV.z],k=-(n[1]*D[1]+n[2]*D[2]),sg=Math.sign(k)||1,cu=D[0],cv=VY*D[1]+VZ*D[2];const w=col.map(d=>n[1]*d[1]+n[2]*d[2]);
    this.H.set(...col.map((d,j)=>sg*(cu*w[j]+k*d[0])),...col.map((d,j)=>sg*(cv*w[j]+k*(VY*d[1]+VZ*d[2]))),...w.map(v=>sg*v));this.P.set(this.on?this.t:-1,this.T,this.C,0);}
}
