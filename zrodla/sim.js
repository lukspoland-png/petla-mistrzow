// Fizyka gracza (zrecznosciowa, z poslizgiem), rywale, kolizje, punkty, nitro
import {clamp,lerp,smooth,damp} from './core.js';
export const GEARS=[0,17,27,38,50,63,77,92];
export function rpmOf(v,g){return clamp(1400+7300*v/GEARS[g],1500,8900);}
export class Player{
  constructor(track,mode){this.t=track;this.m=mode;this.q={};}
  place(s,d){const q=this.t.at(s,d,this.q);this.x=q.x;this.z=q.z;this.h=Math.atan2(q.tx,q.tz);this.vx=this.vz=0;this.v=0;this.vl=0;this.r=0;this.st=0;this.loc=this.t.locate(this.x,this.z);this.prog=s;this.lastS=this.loc.s;this.gear=1;this.nitro=.35;this.drift=0;this.dscore=0;this.off=false;this.rough=0;this.hitT=9;this.shake=0;this.spin=0;this.thr=this.brk=0;this.nOn=false;this.wrong=0;this.slip=0;this.pitch=this.roll=0;this.ax=0;this.alat=0;this.ghost=0;return this;}
  step(dt,inp,go){const m=this.m,t=this.t;const sh=Math.sin(this.h),ch=Math.cos(this.h);let vf=this.vx*sh+this.vz*ch,vl=this.vx*ch-this.vz*sh; // vl + w lewo
    this.thr=go?inp.gas:0;this.brk=inp.brake;const u=clamp(inp.steer,-1,1);
    const stk=(Math.abs(u)>Math.abs(this.st)&&u*this.st>=0)?(inp.analog?11:4.6-2.0*clamp(vf/75,0,1)):9;this.st=damp(this.st,u,stk,dt);
    this.nOn=!!(inp.nitro&&this.nitro>0&&go&&vf>4&&this.thr>.1);if(this.nOn)this.nitro=Math.max(0,this.nitro-dt*.215);
    const wd=Math.abs(this.loc.d)-t.W;const kerb=wd>0&&wd<1.2;this.off=wd>1.4;const grip=(this.off?m.grip*.58:m.grip)*(1+clamp(vf/80,0,1)*m.aero);
    let a=0;const pw=this.nOn?1.62:1;if(this.thr>0)a+=this.thr*Math.min(m.acc*pw,(m.pow*pw)/Math.max(vf,6));const top=m.top*(this.nOn?1.13:1);a*=clamp((top-vf)/7,0,1);a-=.0009*vf*vf*(this.nOn?.6:1)+.25+(this.thr<.05?1.6:0);if(this.off)a-=clamp(vf*.16,0,7.5);
    if(this.brk>0){if(vf>.8)a-=this.brk*m.brake*(this.off?.55:1);else if(go)a-=this.brk*4.5*clamp((9+vf)/6,0,1);}
    if(vf<.3&&a<0&&this.brk<.05)a=vf>0?-vf*3:-vf*3;
    // skret
    const av=Math.abs(vf);const kmax=1/lerp(6.2,13,clamp(av/60,0,1));let kap=this.st*Math.min(kmax,grip*1.10/Math.max(av*av,18));
    const trig=(this.brk>.25&&av>15&&Math.abs(this.st)>.45);if(trig)this.drift=Math.min(1,this.drift+dt*2.6);else this.drift=Math.max(0,this.drift-dt*(Math.abs(this.st)>.3&&this.thr>.3?.55:2.2));
    const rd=kap*vf*(1+this.drift*.62);this.r=damp(this.r,rd,lerp(11,5.5,this.drift),dt);
    // tarcie boczne
    const lim=grip*lerp(1.28,.70,this.drift);const want=-vl*lerp(13,4.2,this.drift);const al=clamp(want,-lim,lim);vl+=al*dt;const ang=Math.atan2(vl,Math.max(av,1));if(Math.abs(ang)>.62){this.r*=1-dt*4.5;}
    this.slip=av>5?Math.abs(ang):0;if(this.drift>.3&&av>12)a-=Math.abs(Math.sin(ang))*3.2;
    vf+=a*dt;vf=Math.max(vf,-9);this.ax=damp(this.ax,a,8,dt);this.alat=damp(this.alat,this.r*vf,8,dt);
    this.vx=sh*vf+ch*vl;this.vz=ch*vf-sh*vl;this.h+=this.r*dt;this.x+=this.vx*dt;this.z+=this.vz*dt;this.v=vf;this.vl=vl;this.spin+=vf*dt/.384;
    // bariery
    this.loc=t.locate(this.x,this.z,this.loc.i);const L=this.loc,W=t.W,lim2=(L.d>0?t.bl:t.br)[L.i]+W-1.02;this.hitT+=dt;let ev=null;
    if(Math.abs(L.d)>lim2){const s=Math.sign(L.d),nx=t.tz[L.i]*s,nz=-t.tx[L.i]*s;const over=Math.abs(L.d)-lim2;this.x-=nx*over;this.z-=nz*over;const vn=this.vx*nx+this.vz*nz;if(vn>0){const im=clamp(vn/13,0,1);this.vx-=nx*vn*1.28;this.vz-=nz*vn*1.28;const k=1-.52*im-.004;this.vx*=k;this.vz*=k;const th=Math.atan2(t.tx[L.i],t.tz[L.i]);let dh=th-this.h;while(dh>Math.PI)dh-=6.28318;while(dh<-Math.PI)dh+=6.28318;if(Math.abs(dh)<1.6)this.h+=dh*clamp(.10+im*.5,0,.6);this.r*=.4;this.drift*=.4;if(vn>1.6){ev={type:'wall',v:im,x:this.x+nx,z:this.z+nz};this.hitT=0;this.shake=Math.max(this.shake,im*1.1+.15);}}L.d=s*lim2;}
    let ds=L.s-this.lastS;if(ds>t.L/2)ds-=t.L;if(ds<-t.L/2)ds+=t.L;this.prog+=ds;this.lastS=L.s;const al2=this.vx*t.tx[L.i]+this.vz*t.tz[L.i];this.wrong=al2<-3?this.wrong+dt:0;
    this.rough=(this.off?1:kerb?.65:.04)*clamp(av/22,0,1);this.shake=damp(this.shake,0,4.5,dt);
    // drift ladowanie nitro
    this.gain=0;if(this.slip>.13&&av>14&&!this.off&&this.hitT>.6){const q=clamp(this.slip/.45,0,1);this.gain=dt*(.05+.13*q);this.nitro=Math.min(1,this.nitro+this.gain);this.dscore+=dt*q*60;}
    // biegi
    if(vf<1&&this.brk>0&&vf<-.3)this.gear=0;else{if(this.gear===0)this.gear=1;const r=rpmOf(av,this.gear);if(r>8450&&this.gear<7)this.gear++;else if(this.gear>1&&av<GEARS[this.gear-1]*.70)this.gear--;}
    return ev;}
  reset(){const s=this.loc.s;const p=this.prog;const q=this.t.at(s,clamp(this.loc.d,-3,3),{});this.x=q.x;this.z=q.z;this.h=Math.atan2(q.tx,q.tz);this.vx=q.tx*8;this.vz=q.tz*8;this.r=0;this.drift=0;this.loc=this.t.locate(q.x,q.z);this.lastS=this.loc.s;this.prog=p;this.ghost=2;}
}
/** Poziomy rywali. Auta maja te sama fizyke co auto gracza (moc, opor, hamulce, nitro); rozni je kierowca:
 * cor – tempo w zakretach [lider, ostatni], look – jak wczesnie hamuje, band – ile zwalnia/przyspiesza, gdy odjedzie albo zostanie,
 * see – z jakiej odleglosci planuje wyprzedzanie, side – jak szybko zmienia tor jazdy, nit – odnawianie nitro na sekunde, err – bledy na minute, gas – ile gazu uzywa */
export const LEVELS=[
  {k:'latwy',n:'Łatwy',o:'Spokojne tempo, hamują wcześnie i zostawiają miejsce',cor:[.875,.770],look:6,band:[-.09,0],see:20,side:2.8,nit:0,err:5,gas:.80,shy:1},
  {k:'sredni',n:'Średni',o:'Równa walka, czasem popełniają błąd',cor:[.960,.835],look:3,band:[-.045,.02],see:27,side:3.6,nit:.006,err:2,gas:.95,shy:0},
  {k:'trudny',n:'Trudny',o:'Jadą na granicy przyczepności, atakują i używają nitro',cor:[.980,.895],look:1,band:[0,0],see:36,side:4.6,nit:.011,err:.4,gas:1,shy:0},
];
export class Rival{
  constructor(track,mode,i,n){this.t=track;this.i=i;this.u=i/(n-1);this.q={};this.m=mode;this.level(1);}
  level(l){this.L=LEVELS[l];this.sk=lerp(this.L.cor[0],this.L.cor[1],this.u)+(this.i%3)*.005;}
  place(s,d){this.prog=s;this.d=d;this.dv=0;this.v=0;this.off=d;this.brk=0;this.spin=0;this.hd=0;this.bump=0;this.yaw=0;this.pd=1e9;this.cd=0;this.fin=0;this.nit=this.L.nit?.35:0;this.nOn=false;this.er=0;this.erT=5+Math.random()*40;this.upd(0);return this;}
  step(dt,go,cars,player,prof){const t=this.t,N=t.N,D=this.L,m=this.m;const s=((this.prog%t.L)+t.L)%t.L;const i=Math.floor(s/t.ds)%N;
    // blad kierowcy: spoznione hamowanie konczy sie szerszym wyjsciem i odjeciem gazu
    if(go){this.erT-=dt;if(this.erT<0){this.erT=(.5+Math.random())*60/D.err;this.er=.9;}}this.er=Math.max(0,this.er-dt);
    let vt=prof[(i+D.look)%N]*this.sk;const gap=player.prog-this.prog;vt*=1+clamp(gap/420,D.band[0],D.band[1]);this.bump=Math.max(0,this.bump-dt);if(this.bump>0)vt*=.82;if(this.er>0)vt*=.88;
    // nitro na prostych: ten sam zbiornik i ta sama sila co u gracza
    if(go)this.nit=Math.min(1,this.nit+D.nit*dt);const str=prof[i]>m.top*.93&&prof[(i+30)%N]>m.top*.80;this.nOn=go&&this.v>16&&str&&(this.nOn?this.nit>.01:this.nit>.30);if(this.nOn){this.nit=Math.max(0,this.nit-dt*.215);vt=m.top*1.13;}
    // linia + wyprzedzanie
    let want=t.line[(i+5)%N]*.86+Math.sin(this.i*2.4)*.6+(this.er>0?-Math.sign(t.line[i]||1)*1.6:0);let lim=99;for(const c of cars){if(c===this)continue;const g=c.prog-this.prog,me=D.shy&&c.c===player;if(g>0&&g<D.see&&Math.abs(c.d-this.d)<2.3){if(c.v<this.v+3||g<9){const side=Math.abs(this.d-c.d)>.8?Math.sign(this.d-c.d):c.d>0?-1:1;let tgt=c.d+side*2.9;if(Math.abs(tgt)>t.W-1.25)tgt=c.d-side*2.9;if(!me||g<7)want=lerp(want,tgt,smooth(D.see,7,g));const k=me?14:8.5;if(g<k&&Math.abs(c.d-this.d)<1.9)lim=Math.min(lim,c.v-(k-g)*.7);}}else if(Math.abs(g)<=6&&Math.abs(c.d-this.d)<(D.shy?3.4:2.9)){want=c.d+Math.sign(this.d-c.d||1)*(D.shy?3.5:3);}}
    want=clamp(want,-t.W+1.25,t.W-1.25);vt=Math.min(vt,Math.max(lim,4));
    const pw=this.nOn?1.62:1,top=m.top*(this.nOn?1.13:1),v0=this.v;const acc=D.gas*Math.min(m.acc*pw,m.pow*pw/Math.max(v0,6))*clamp((top-v0)/7,0,1)-.0009*v0*v0*(this.nOn?.6:1)-.25;
    const a=go?(vt>v0?acc*(v0<vt-1?1:.4):-Math.min(m.brake,(v0-vt)*4)):-v0*3;this.brk=damp(this.brk,a<-3.5?1:0,14,dt);this.v=Math.max(0,this.v+a*dt);
    this.dv=damp(this.dv,clamp((want-this.d)*1.4,-D.side,D.side)*clamp(this.v/16,0,1),4.5,dt);this.d+=this.dv*dt;const mx=t.W+1;if(Math.abs(this.d)>mx){this.d=Math.sign(this.d)*mx;this.dv*=-.3;}
    const k=t.smK[i];this.prog+=this.v*dt/(1-clamp(k*this.d,-.3,.3));this.spin+=this.v*dt/.384;this.hd=damp(this.hd,Math.atan2(this.dv,Math.max(this.v,7)),9,dt);this.yaw=damp(this.yaw,0,3,dt);this.ax=a;this.upd(dt);}
  upd(){const q=this.t.at(this.prog,this.d,this.q);this.x=q.x;this.z=q.z;this.h=Math.atan2(q.tx,q.tz)+this.hd+this.yaw;this.y=q.y;this.ty=q.ty;this.k=q.k;this.vx=q.tx*this.v+q.tz*this.dv;this.vz=q.tz*this.v-q.tx*this.dv;}
}
/** zderzenie gracz–rywal: dwa kregi na auto */
export function collide(p,r){if(p.ghost>0)return null;const dx=r.x-p.x,dz=r.z-p.z;if(dx*dx+dz*dz>30)return null;let best=null;for(const a of[1.12,0,-1.12])for(const b of[1.12,0,-1.12]){const ax=p.x+Math.sin(p.h)*a*1.12,az=p.z+Math.cos(p.h)*a*1.12,bx=r.x+Math.sin(r.h)*b*1.12,bz=r.z+Math.cos(r.h)*b*1.12;const x=bx-ax,z=bz-az,d=Math.hypot(x,z);if(d<2.06&&(!best||d<best.d))best={d,nx:x/(d||1),nz:z/(d||1),x:(ax+bx)/2,z:(az+bz)/2};}
  if(!best)return null;const{nx,nz,d}=best,o=2.06-d;p.x-=nx*o*.6;p.z-=nz*o*.6;const lat=nx*r.q.tz-nz*r.q.tx,lon=nx*r.q.tx+nz*r.q.tz;r.d+=lat*o*.5;const rv=(p.vx-r.vx)*nx+(p.vz-r.vz)*nz;if(rv>0){const j=rv*.62;p.vx-=nx*j;p.vz-=nz*j;const k=1-clamp(rv/26,0,.35);p.vx*=k;p.vz*=k;r.v=Math.max(0,r.v+lon*j*.8);r.dv+=lat*j*.9;r.yaw+=clamp(lat*lon*-rv*.03,-.25,.25);r.bump=.9;if(rv>1.2){p.shake=Math.max(p.shake,clamp(rv/12,.12,1));p.hitT=0;}return{type:'car',v:clamp(rv/13,0,1),x:best.x,z:best.z,rv};}return{type:'touch',v:0,rv:0,x:best.x,z:best.z};}
