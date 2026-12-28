// Dzwiek: silnik V8 z paczki petli (wydech pod gazem, wydech bez gazu, dolot; 9 punktow obrotow), sprezarka, popcorn i strzaly z wydechu,
// zawor upustowy, rozrusznik, nitro, rywale w przestrzeni z efektem Dopplera; opony, wiatr, deszcz i uderzenia z szumu
import {clamp,lerp,smooth} from './core.js';
import MAP from './silnik.json';
const ON=[800,1200,1800,2500,3300,4200,5200,6200,7200],IN=[2500,3300,4200,5200,6200,7200],PRE=.06;
/** obroty z licznika gry (1150..8600) na obroty dzwieku (800..7250): paczka konczy sie na 7200 */
const SAT=.86,EG=1.12,snd=r=>clamp(800+(r-1150)*.866,780,7400),pop=()=>'pop'+(Math.random()*8|0),bang=()=>'bang'+(Math.random()*4|0);
/** wagi dwoch sasiednich petli; petle graja w tej samej fazie walu, wiec wystarczy zwykle przejscie liniowe */
function weights(P,rpm,out){for(let i=0;i<P.length;i++)out[i]=0;if(rpm<=P[0]){out[0]=1;return;}if(rpm>=P[P.length-1]){out[P.length-1]=1;return;}for(let i=0;i<P.length-1;i++)if(rpm<P[i+1]){const t=(rpm-P[i])/(P[i+1]-P[i]);out[i]=1-t;out[i+1]=t;return;}}
export class Audio{
  constructor(){this.on=true;this.c=null;this.vE=.8;this.vR=.7;this.maxRiv=4;this.log=null;this.fire=[];this.idle();}
  idle(){this.e={rpm:800,st:0,pd:1,tail:0,was:false,load:0,gear:1,cut:0,pop:0,thr:0,nx:0,nit:false,sp:0,wa:new Float32Array(ON.length),wc:new Float32Array(IN.length),dt:0,last:this.tn??performance.now()/1000};}
  now(){return this.tn??this.c.currentTime;}
  start(){if(this.c){if(this.c.state!=='running'&&!document.hidden)this.c.resume?.();return;}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;let c;try{c=new A({latencyHint:'interactive'});}catch{return;}this.build(c);c.resume?.();
    document.addEventListener('visibilitychange',()=>{if(document.hidden)c.suspend?.();else c.resume?.();});
    (this.raw||this.fetch()).then(b=>b&&this.load(b)).catch(()=>{});}
  /** pobiera i od razu dekoduje w tle (bez dotyku ekranu wolno dekodowac, nie wolno tylko grac), zeby rozrusznik zdazyl na start */
  fetch(){if(this.raw)return this.raw;const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;return this.raw=fetch('assets/silnik.mp3').then(r=>r.ok?r.arrayBuffer():null).then(b=>b&&new Promise((ok,no)=>{const q=new O(1,48000,48000).decodeAudioData(b,ok,no);q?.catch?.(no);})).catch(()=>null);}
  build(c){this.c=c;const G=(v,to)=>{const g=c.createGain();g.gain.value=v;if(to)g.connect(to);return g;};this.G=G;
    this.vol=G(this.on?.9:0,c.destination);const lim=this.out=c.createDynamicsCompressor();lim.threshold.value=-3.5;lim.knee.value=5;lim.ratio.value=14;lim.attack.value=.002;lim.release.value=.16;lim.connect(this.vol);
    this.busE=G(this.vE,this.out);this.busR=G(this.vR,this.out);
    const nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.nb=nb;
    const ns=(type,fr,q)=>{const s=c.createBufferSource();s.buffer=nb;s.loop=true;const f=c.createBiquadFilter();f.type=type;f.frequency.value=fr;f.Q.value=q;const g=G(0,this.busR);s.connect(f).connect(g);s.start(0,Math.random());return{f,g};};
    this.tyre=ns('bandpass',900,3);this.wind=ns('bandpass',500,.5);this.rain=ns('highpass',2500,.4);this.road=ns('lowpass',180,.7);this.wip=ns('bandpass',1150,1.4);}
  async load(b){const c=this.c;if(b instanceof ArrayBuffer)b=await c.decodeAudioData(b);const x=b.getChannelData(0),R=b.sampleRate,k=R/48000;let pk=0,at=0;for(let i=0,n=Math.floor(.2*R);i<n;i++)if(Math.abs(x[i])>pk){pk=Math.abs(x[i]);at=i;}/* znacznik na poczatku pliku: dekodery dodaja rozne opoznienie */
    this.B={};for(const n in MAP){const[o,l,r]=MAP[n],p=r||n==='nroar'?PRE:0,s=Math.round(at+(o-p*48000)*k),m=Math.min(x.length-s,Math.ceil((l+2*p*48000)*k));const q=c.createBuffer(1,m,R);q.copyToChannel(x.subarray(s,s+m),0);this.B[n]={b:q,l:l/48000,r,p};}
    this.engine();}
  loop(n,to,t0){const B=this.B[n],s=this.c.createBufferSource();s.buffer=B.b;s.loop=true;s.loopStart=B.p;s.loopEnd=B.p+B.l;const g=this.G(0,to);s.connect(g);s.start(t0,B.p);return{s,g:g.gain,r:B.r,k:s.playbackRate};}
  engine(){const c=this.c,G=this.G,t0=this.now()+.05,F=(t,f,q,g,to)=>{const b=c.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=q;b.gain.value=g;b.connect(to);return b;};
    this.lp=F('lowpass',18000,.5,0,this.busE);this.body=F('peaking',850,.6,0,this.lp);this.eg=G(0,this.body);
    /* bas i miekkie nasycenie (tanh): glosniej bez przesterowania i bez pompowania, a harmoniczne basu slychac tez w glosniku telefonu */
    const sat=to=>{const w=c.createWaveShaper(),q=new Float32Array(2049);for(let i=0;i<2049;i++){const x=(i-1024)/1024*3;q[i]=SAT*Math.tanh(x/SAT);}w.curve=q;w.oversample='2x';w.connect(to);const pre=G(1/3,w),m=F('peaking',220,.8,this.phone?2:0,pre),b=F('lowshelf',125,.7,this.phone?2:4,m);return b;};
    this.bass=sat(this.lp);this.body.disconnect();this.body.connect(this.bass);this.rbus=sat(this.busE);
    this.eg2=G(.62,this.lp);
    this.lon=ON.map(r=>this.loop('on'+r,this.eg,t0));this.lof=ON.map(r=>this.loop('off'+r,this.eg,t0));this.lin=IN.map(r=>this.loop('in'+r,this.eg,t0));this.sc=this.loop('sc',this.eg,t0);
    this.nl=F('lowpass',18000,.5,0,this.busE);this.nr=this.loop('nroar',this.nl,t0);this.pl=F('lowpass',18000,.5,0,this.busE);
    this.rv=[];for(let i=0;i<this.maxRiv;i++){const p=c.createPanner();p.panningModel='equalpower';p.distanceModel='inverse';p.refDistance=8;p.rolloffFactor=1.35;p.maxDistance=220;p.connect(this.rbus);const l=F('lowpass',4000,.6,0,p),g=G(0,l);this.rv.push({p,l,g:g.gain,a:this.loop('on4200',g,t0),b:this.loop('on6200',g,t0),id:-1,pop:0,nx:0,thr:0,w:0,d:0,vr:0});}
    this.idle();}
  set(p,v,k=.03){if(!Number.isFinite(v))return;const o=p._v;if(o!==undefined&&Math.abs(o-v)<=Math.abs(o)*4e-4+1e-6)return;p._v=v;p.setTargetAtTime(v,this.now(),k);}
  shot(n,v,rate=1,to=this.pl,dl=0){const B=this.B?.[n];if(!B)return;const t=this.now()+dl,s=this.c.createBufferSource();s.buffer=B.b;s.playbackRate.value=rate;const g=this.G(v,to);s.connect(g);s.start(t);s.onended=()=>g.disconnect();this.log?.push([+t.toFixed(3),n,+v.toFixed(2)]);}
  /** stan silnika i popcorn; dziala tez bez dzwieku, bo od tych samych strzalow zaleza plomienie z rur */
  mind(s){const e=this.e,t=this.tn??performance.now()/1000,dt=e.dt=clamp(t-e.last,0,.1);e.last=t;if(!s.active){e.pop=e.tail=0;e.was=false;this.fire.length=0;if(!s.pause)e.st=0;return;}
    /* rozrusznik na starcie wyscigu, potem silnik zaskakuje i siada na wolne obroty */ if(!e.was){e.was=true;if(s.grid){e.st=1.5;e.rpm=800;e.load=0;this.shot('starter',.85,1,this.eg2);}}const crank=e.crank=e.st>.55;if(e.st>0)e.st=Math.max(0,e.st-dt);const flare=e.st>0&&!crank;
    // biegi: krotkie odciecie zaplonu, potem obroty spadaja naprawde; przy redukcji przegazowka
    if(s.gear!==e.gear){const up=s.gear>e.gear;if(up&&e.gear>0){e.cut=.10;if(e.load>.6&&e.rpm>4600)this.boom(bang(),.75+.25*Math.random(),.95+.15*Math.random(),.045);}else if(!up&&e.rpm>2600&&s.v>8){e.blip=.18;if(s.thr<.3){e.pd=Math.max(e.pop,.8+.5*Math.random());e.pop=e.pd;e.tail=1.9;e.nx=.03;}}e.gear=s.gear;}
    e.cut=Math.max(0,e.cut-dt);e.blip=Math.max(0,(e.blip||0)-dt);const tg=flare?2650:snd(s.rpm*(e.blip>0?1.06:1));e.rpm+=(tg-e.rpm)*(1-Math.exp(-dt/(tg<e.rpm?(s.grid?.3:.050):.035)));const ld=e.cut>0||crank?0:flare?.55:Math.max(s.thr,e.blip>0?.6:0);e.load+=(ld-e.load)*(1-Math.exp(-dt/(ld<e.load?.025:.030)));
    // popcorn: po zdjeciu nogi z gazu niespalone paliwo strzela w wydechu; odstepy, glosnosc i wysokosc losowe
    e.sp+=(e.load*clamp(e.rpm/7000,0,1)-e.sp)*(1-Math.exp(-dt/.4));
    if(e.thr>.45&&s.thr<.15&&e.rpm>3000){e.pd=e.pop=clamp(.5+1.9*(e.rpm-3000)/4000+.4*(Math.random()-.5),.5,2.4);e.tail=e.rpm>4500?2.6:1.1;e.nx=.02+.04*Math.random();if(e.sp>.35)this.shot(Math.random()<.4?'flut':'swoosh',.30+.45*e.sp,.94+.12*Math.random(),this.eg2);}
    e.thr=s.thr<.15&&e.thr>.45?0:Math.max(s.thr,e.thr-dt*2.5);if(s.thr>.2)e.pop=e.tail=0;
    if((e.pop>0||e.tail>0)&&e.rpm>1900){if(e.pop>0)e.pop-=dt;else e.tail-=dt;e.nx-=dt;if(e.nx<=0){const k=e.pop>0?clamp(e.pop/e.pd,.25,1):.18,big=Math.random()<.11;this.boom(big?bang():pop(),big?1.1:.68+.47*Math.random(),.9+.2*Math.random());e.nx=clamp(-Math.log(1-Math.random()*.97)*.05+.022,0,.2)/k**.8;}}}
  /** strzal z wydechu: dzwiek i zapis chwili, w ktorej bedzie go slychac (z opoznieniem glosnika) */
  boom(n,v,rate,dl=0){const c=this.c,run=c&&(c.state==='running'||this.tn!==undefined);if(run)this.shot(n,v,rate,this.pl,dl);this.fire.push({t:performance.now()/1000+dl+.0017/rate+(run?c.outputLatency||c.baseLatency||0:0),v,big:n[0]==='b'});}
  /** strzaly, ktore slychac najpozniej za `ahead` sekund */
  due(ahead){const f=this.fire,t=performance.now()/1000+ahead,o=[];for(let i=0;i<f.length;)if(f[i].t<=t){const q=f.splice(i,1)[0];if(t-q.t<.25)o.push(q);}else i++;return o;}
  /** s: active, menu, rpm, gear, thr, brk, inside, slip, v, rain, nitro (0..1), rough, riv:[{id,x,y,z,rpm,thr,kind}] w ukladzie kamery */
  upd(s){this.mind(s);if(!this.c||this.c.state==='closed')return;const S=(p,v,k)=>this.set(p,v,k);
    S(this.tyre.g.gain,s.active?clamp(s.slip,0,1)*.17:0);S(this.tyre.f.frequency,760+s.slip*420);S(this.wind.g.gain,s.active?s.v/80*(s.inside?.07:.11):0);S(this.wind.f.frequency,350+s.v*9);S(this.rain.g.gain,s.active||s.menu?s.rain*.05:0);S(this.road.g.gain,s.active?s.rough*.6+(s.v/80)*.10:0);
    S(this.wip.g.gain,s.active&&s.wip?Math.min(.030,s.wip*.010):0,.03);if(!this.lon)return;const e=this.e,dt=e.dt,crank=e.crank;if(!s.active){S(this.eg.gain,0,.05);S(this.nr.g,0,.05);for(const r of this.rv)S(r.g,0,.05);e.nit=false;return;}
    const r=e.rpm,L=e.load,inn=s.inside;weights(ON,r,e.wa);weights(IN,r,e.wc);const kk=.012,lo=clamp((r-1900)/600,0,1);
    this.lon.forEach((q,i)=>{S(q.k,r/q.r,kk);S(q.g,e.wa[i]*L,kk);});this.lof.forEach((q,i)=>{S(q.k,r/q.r,kk);S(q.g,e.wa[i]*(1-L),kk);});this.lin.forEach((q,i)=>{S(q.k,r/q.r,kk);S(q.g,e.wc[i]*L*.7*lo*(inn?1.5:1),kk);});
    S(this.sc.k,r/6000,kk);S(this.sc.g,Math.pow(clamp((r-1000)/6000,0,1.1),1.3)*(.1+.9*L)*(inn?.75:.42),kk);
    S(this.eg.gain,crank?0:EG*lerp(.66,1,clamp((r-850)/1400,0,1))*(inn?.70:1),kk);S(this.lp.frequency,inn?900+1500*L+r*.12:6500);S(this.bass.gain,(this.phone?2:4)*lerp(.6,1,clamp((r-850)/1400,0,1))+1.3*clamp((r-5200)/1600,0,1)*L);S(this.body.frequency,inn?150:850);S(this.body.gain,inn?4:2.2);
    // nitro
    const n=s.nitro>0;if(n&&!e.nit)this.shot('nburst',.9,1,this.nl);e.nit=n;S(this.nr.g,s.nitro*.68,n?.08:.09);S(this.nl.frequency,inn?1500:18000);S(this.pl.frequency,inn?1700:18000);
    // rywale: najblizsi dostaja glos; predkosc zblizania zmienia wysokosc (Doppler)
    const R=s.riv||[];const near=R.slice().sort((a,b)=>a.d-b.d).slice(0,this.rv.length),ids=near.map(q=>q.id);for(const q of this.rv){let o=near.find(z=>z.id===q.id);if(!o){q.w=Math.max(0,q.w-dt*7);if(q.w<=0){const f=near.find(z=>!this.rv.some(y=>y.id===z.id));if(f){q.id=f.id;q.d=f.d;q.vr=0;q.x=f;o=f;}else q.id=-1;}}else q.w=Math.min(1,q.w+dt*5);
      if(o){if(dt>0){const v=clamp((q.d-o.d)/dt,-95,95);q.vr+=(v-q.vr)*(1-Math.exp(-dt/.06));}q.d=o.d;const P=q.p,kd=[.93,1,1.06,.88,1.12][o.kind%5],dop=q.dop=clamp(343/(343-q.vr),.78,1.36),rr=snd(o.rpm*kd);if(P.positionX){S(P.positionX,o.x,.02);S(P.positionY,o.y,.02);S(P.positionZ,o.z,.02);}else P.setPosition(o.x,o.y,o.z);const m=clamp((rr-4200)/2000,0,1);S(q.a.k,rr/4200*dop,.03);S(q.b.k,rr/6200*dop,.03);if(q.thr>.5&&o.thr<.5&&o.d<70&&rr>3000)q.pop=2.4;q.thr=o.thr;if(o.thr>.5)q.pop=0;if(o.nit&&!q.nit&&o.d<70)this.shot('nburst',.8*q.w,1,q.l);q.nit=o.nit;if(q.pop>0){q.pop-=dt;q.nx-=dt;if(q.nx<=0){this.shot(Math.random()<.1?bang():pop(),.8*q.w,dop*(.9+.2*Math.random()),q.l);q.nx=.035+.16*Math.random()/clamp(q.pop/1.6,.25,1);}};S(q.a.g,1-m);S(q.b.g,m);S(q.l.frequency,(5200+3200*o.thr+[0,900,-900,1500,300][o.kind%5])*(inn?.30:1)*lerp(1,.16,Math.sqrt(clamp(o.d/110,0,1))));}
      S(q.g,q.w*(o?.55+.45*o.thr:.5)*(inn?.6:1.75),.03);}}
  /** podglad glosnosci w menu */
  test(k){if(!this.c)return;if(k==='R'){this.beep(660,.18);return;}if(!this.B||this.tst)return;this.tst=1;const t0=performance.now(),f=()=>{const u=(performance.now()-t0)/1000;if(u>1.5){this.tst=0;return;}this.upd({active:true,rpm:1200+5600*smooth(0,.7,u)-3800*smooth(.8,1.5,u),gear:1,thr:u<.75?1:0,brk:0,inside:false,slip:0,v:0,rain:0,nitro:0,rough:0});requestAnimationFrame(f);};this.e.gear=1;f();}
  beep(f,t=.16,v=.22){if(!this.c)return;const c=this.c,o=c.createOscillator(),n=c.currentTime;o.frequency.value=f;o.type='triangle';const g=this.G(v,this.busR);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);o.connect(g);o.start();o.stop(n+t);}
  hit(v){if(!this.c)return;const c=this.c,n=c.currentTime,s=c.createBufferSource();s.buffer=this.nb;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=260+v*1100;const g=this.G(0,this.busR);g.gain.setValueAtTime(clamp(v,.1,1)*1.1,n);g.gain.exponentialRampToValueAtTime(.001,n+.38);s.connect(f).connect(g);s.start(0,Math.random(),.4);}
  volume(e,r){this.vE=e;this.vR=r;if(this.c){this.set(this.busE.gain,e,.02);this.set(this.busR.gain,r,.02);}}
  toggle(){this.on=!this.on;if(this.c)this.set(this.vol.gain,this.on?.9:0,.02);return this.on;}
}
