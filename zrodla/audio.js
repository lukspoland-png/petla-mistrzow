// Dzwiek w calosci syntezowany (bez plikow): silnik, opony, wiatr, deszcz, nitro, zderzenia, sygnaly
import {clamp} from './core.js';
export class Audio{
  constructor(){this.on=true;this.c=null;}
  start(){if(this.c){this.c.resume?.();return;}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const c=this.c=new A();this.out=c.createDynamicsCompressor();this.vol=c.createGain();this.vol.gain.value=this.on?.55:0;this.out.connect(this.vol).connect(c.destination);
    const nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.nb=nb;
    const eng=(vol)=>{const g=c.createGain();g.gain.value=0;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=900;f.Q.value=1.2;const ws=c.createWaveShaper();const cv=new Float32Array(512);for(let i=0;i<512;i++){const x=i/256-1;cv[i]=Math.tanh(x*2.6);}ws.curve=cv;const o=[[.5,'sawtooth',.42],[1,'sawtooth',.34],[1.5,'square',.10],[2,'sawtooth',.16],[3.02,'triangle',.12]].map(([m,t,a])=>{const q=c.createOscillator();q.type=t;const h=c.createGain();h.gain.value=a;q.connect(h).connect(ws);q.start();return[q,m];});ws.connect(f).connect(g).connect(this.out);return{g,f,o};};
    this.e=eng();this.r=eng();const ns=(type,fr,q)=>{const s=c.createBufferSource();s.buffer=nb;s.loop=true;const f=c.createBiquadFilter();f.type=type;f.frequency.value=fr;f.Q.value=q;const g=c.createGain();g.gain.value=0;s.connect(f).connect(g).connect(this.out);s.start(0,Math.random());return{f,g};};
    this.tyre=ns('bandpass',900,3);this.wind=ns('bandpass',500,.5);this.rain=ns('highpass',2500,.4);this.nitro=ns('bandpass',1800,.8);this.road=ns('lowpass',180,.7);}
  set(p,v,k=.06){p.setTargetAtTime(v,this.c.currentTime,k);}
  upd(s){if(!this.c)return;const f=s.rpm/60*2.5*.5+18;for(const[o,m]of this.e.o)this.set(o.frequency,f*m,.025);this.set(this.e.f.frequency,(s.inside?520:900)+s.thr*(s.inside?1500:3200)+s.rpm*.18);this.set(this.e.g.gain,s.active?(.10+.14*s.thr)*(s.inside?1.1:1):0);
    const rf=s.rv/60*2.5*.5*110+30;for(const[o,m]of this.r.o)this.set(o.frequency,rf*m,.08);this.set(this.r.f.frequency,700+1400*s.rn);this.set(this.r.g.gain,s.active?.09*s.rn:0);
    this.set(this.tyre.g.gain,s.active?clamp(s.slip,0,1)*(s.gravel?.05:.13):0);this.set(this.tyre.f.frequency,s.gravel?420:760+s.slip*420);this.set(this.wind.g.gain,s.active?s.v/80*.07:0);this.set(this.wind.f.frequency,350+s.v*9);this.set(this.rain.g.gain,s.active||s.menu?s.rain*.035:0);this.set(this.nitro.g.gain,s.nitro?.12:0);this.set(this.road.g.gain,s.active?s.rough*.5+(s.v/80)*.06:0);}
  beep(f,t=.16,v=.22){if(!this.c)return;const c=this.c,o=c.createOscillator(),g=c.createGain();o.frequency.value=f;o.type='triangle';g.gain.setValueAtTime(v,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+t);o.connect(g).connect(this.out);o.start();o.stop(c.currentTime+t);}
  hit(v){if(!this.c)return;const c=this.c,s=c.createBufferSource();s.buffer=this.nb;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=260+v*1100;const g=c.createGain();g.gain.setValueAtTime(clamp(v,.1,1)*.9,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.38);s.connect(f).connect(g).connect(this.out);s.start(0,Math.random(),.4);}
  toggle(){this.on=!this.on;if(this.c)this.set(this.vol.gain,this.on?.55:0,.02);return this.on;}
}
