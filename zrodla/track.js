// Tor: os z lukow, probkowanie, linia wyscigowa, profil predkosci, wyszukiwanie najblizszego punktu
import {clamp,lerp,smooth} from './core.js';
const DEF={
  tor:{w:6.6, pts:[[0,-360,60],[0,330,75],[150,420,70],[285,330,60],[235,150,55],[360,40,60],[520,95,70],[640,-20,60],[600,-230,75],[430,-205,45],[330,-330,50],[395,-470,55],[200,-560,70],[20,-520,75]],
    hill:s=>3.2*Math.sin(s*6.283*2+.6)+2.6*Math.sin(s*6.283*3+2.1)},
  miasto:{w:6.6, pts:[[0,-300,34],[0,300,34],[170,300,40],[170,150,34],[330,150,36],[330,330,40],[500,330,38],[500,-20,36],[380,-20,34],[380,-190,34],[540,-190,40],[540,-380,40],[190,-380,38],[130,-300,60]], hill:()=>0},
  rajd:{w:4.6, pts:[[0,-300,60],[0,200,50],[-90,290,40],[-40,400,45],[90,430,50],[180,330,45],[130,210,40],[230,120,45],[350,190,45],[450,110,50],[400,-30,45],[500,-130,50],[430,-280,60],[280,-240,40],[230,-350,45],[110,-430,55]],
    hill:s=>4.5*Math.sin(s*6.283*2+1.)+3.2*Math.sin(s*6.283*5)+1.1*Math.sin(s*6.283*11+2)}
};
export class Track{
  constructor(kind){
    const D=DEF[kind];this.kind=kind;this.W=D.w;
    // polilinia z zaokraglonymi naroznikami
    const P=D.pts,n=P.length,raw=[];
    for(let i=0;i<n;i++){const a=P[(i+n-1)%n],b=P[i],c=P[(i+1)%n];let ux=a[0]-b[0],uz=a[1]-b[1],vx=c[0]-b[0],vz=c[1]-b[1];const lu=Math.hypot(ux,uz),lv=Math.hypot(vx,vz);ux/=lu;uz/=lu;vx/=lv;vz/=lv;
      const cs=clamp(ux*vx+uz*vz,-1,1),half=Math.acos(cs)/2;let t=b[2]/Math.tan(half);t=Math.min(t,lu*.48,lv*.48);
      const p0=[b[0]+ux*t,b[1]+uz*t],p1=[b[0]+vx*t,b[1]+vz*t],R=t*Math.tan(half),bx=ux+vx,bz=uz+vz,bl=Math.hypot(bx,bz)||1,h=R/Math.sin(half),cx=b[0]+bx/bl*h,cz=b[1]+bz/bl*h;
      let a0=Math.atan2(p0[1]-cz,p0[0]-cx),a1=Math.atan2(p1[1]-cz,p1[0]-cx),da=a1-a0;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;
      const k=Math.max(4,Math.ceil(Math.abs(da)*R/2));for(let j=0;j<=k;j++){const q=a0+da*j/k;raw.push([cx+Math.cos(q)*R,cz+Math.sin(q)*R]);}
    }
    const res=(pts,step)=>{const L=[0];for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];L.push(L[i]+Math.hypot(b[0]-a[0],b[1]-a[1]));}const T=L[pts.length],N=Math.round(T/step),o=[];let j=0;for(let i=0;i<N;i++){const s=i*T/N;while(L[j+1]<s)j++;const a=pts[j],b=pts[(j+1)%pts.length],f=(s-L[j])/((L[j+1]-L[j])||1);o.push([lerp(a[0],b[0],f),lerp(a[1],b[1],f)]);}return[o,T];};
    let[q]=res(raw,3);
    for(let k=0;k<(kind==='miasto'?14:26);k++)q=q.map((p,i)=>{const a=q[(i+q.length-1)%q.length],b=q[(i+1)%q.length];return[(a[0]+b[0]+2*p[0])/4,(a[1]+b[1]+2*p[1])/4];});
    let T;[q,T]=res(q,3);
    // start: srodek dlugiej prostej (pierwszy odcinek)
    let st=0,bd=1e9;const sx=0,sz=kind==='rajd'?-60:60;q.forEach((p,i)=>{const d=Math.hypot(p[0]-sx,p[1]-sz);if(d<bd){bd=d;st=i;}});q=[...q.slice(st),...q.slice(0,st)];
    const N=q.length;this.N=N;this.L=T;this.ds=T/N;this.x=new Float32Array(N);this.z=new Float32Array(N);this.y=new Float32Array(N);this.tx=new Float32Array(N);this.tz=new Float32Array(N);this.k=new Float32Array(N);this.ty=new Float32Array(N);
    const h0=D.hill(0);for(let i=0;i<N;i++){this.x[i]=q[i][0];this.z[i]=q[i][1];const s=i/N,near=Math.min(s,1-s)*T;this.y[i]=(D.hill(s)-h0)*smooth(90,260,near);}
    for(let i=0;i<N;i++){const a=(i+N-1)%N,b=(i+1)%N;let dx=this.x[b]-this.x[a],dz=this.z[b]-this.z[a];const l=Math.hypot(dx,dz);this.tx[i]=dx/l;this.tz[i]=dz/l;this.ty[i]=(this.y[b]-this.y[a])/l;}
    for(let i=0;i<N;i++){const a=(i+N-2)%N,b=(i+2)%N;this.k[i]=(this.tz[a]*this.tx[b]-this.tx[a]*this.tz[b])/(4*this.ds);} // >0 zakret w lewo (x+ lewo przy jezdzie +z)
    // lewa normalna: l=(tz,0,-tx) -> dla t=+z daje +x
    this.smK=this.blur(this.k,8);this.wide=this.blur(this.k,22);
    // bariery: odleglosc od krawedzi jezdni po lewej/prawej
    this.bl=new Float32Array(N);this.br=new Float32Array(N);
    for(let i=0;i<N;i++){const k=this.wide[i];let l,r;if(kind==='miasto'){l=r=1.5;}else if(kind==='rajd'){l=r=2.6;l+=clamp(-k*150,0,2.5);r+=clamp(k*150,0,2.5);}else{l=5.5+clamp(-k*900,0,9);r=5.5+clamp(k*900,0,9);}this.bl[i]=l;this.br[i]=r;}
    this.bl=this.blur(this.bl,10);this.br=this.blur(this.br,10);
    // siatka haszujaca
    this.cell=24;this.hash=new Map();for(let i=0;i<N;i++){const c=Math.floor(this.x[i]/24)+','+Math.floor(this.z[i]/24);(this.hash.get(c)||this.hash.set(c,[]).get(c)).push(i);}
    this.line=this.raceLine();this.vmax=null;
  }
  blur(a,r){const N=a.length,o=new Float32Array(N);for(let i=0;i<N;i++){let s=0,w=0;for(let j=-r;j<=r;j++){const k=1-Math.abs(j)/(r+1);s+=a[(i+j+N*2)%N]*k;w+=k;}o[i]=s/w;}return o;}
  raceLine(){const N=this.N,d=new Float32Array(N),m=this.W-1.55;const X=i=>this.x[i]+this.tz[i]*d[i],Z=i=>this.z[i]-this.tx[i]*d[i];
    for(let it=0;it<500;it++){const st=it<250?6:2;for(let i=0;i<N;i++){const a=(i+N-st)%N,b=(i+st)%N;const mx=(X(a)+X(b))/2,mz=(Z(a)+Z(b))/2;const t=(mx-this.x[i])*this.tz[i]-(mz-this.z[i])*this.tx[i];d[i]=clamp(lerp(d[i],t,.55),-m,m);}}
    return this.blur(d,3);}
  speedProfile(grip,top,brake){const N=this.N,v=new Float32Array(N),ds=this.ds;const X=i=>this.x[(i+N)%N]+this.tz[(i+N)%N]*this.line[(i+N)%N],Z=i=>this.z[(i+N)%N]-this.tx[(i+N)%N]*this.line[(i+N)%N];
    for(let i=0;i<N;i++){const s=4,ax=X(i)-X(i-s),az=Z(i)-Z(i-s),bx=X(i+s)-X(i),bz=Z(i+s)-Z(i);const la=Math.hypot(ax,az),lb=Math.hypot(bx,bz);const k=Math.abs(ax*bz-az*bx)/(la*lb)/((la+lb)/2)+1e-5;v[i]=Math.min(top,Math.sqrt(grip/k));}
    for(let r=0;r<2;r++)for(let i=N-1;i>=0;i--){const n=v[(i+1)%N];v[i]=Math.min(v[i],Math.sqrt(n*n+2*brake*ds));}
    return v;}
  /** wspolrzedne toru: s (m), d (m, + lewo) */
  locate(x,z,hint=-1){let bi=-1,bd=1e9;const N=this.N;const t=i=>{const d=(this.x[i]-x)**2+(this.z[i]-z)**2;if(d<bd){bd=d;bi=i;}};
    if(hint>=0){for(let j=-14;j<=14;j++)t((hint+j+N)%N);if(bd>900)bi=-1;}
    if(bi<0){bd=1e9;for(let r=1;r<4&&bi<0;r+=2){const cx=Math.floor(x/24),cz=Math.floor(z/24);for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){const c=this.hash.get((cx+i)+','+(cz+j));if(c)c.forEach(t);}}if(bi<0)for(let i=0;i<N;i++)t(i);}
    const dx=x-this.x[bi],dz=z-this.z[bi],along=dx*this.tx[bi]+dz*this.tz[bi];return{i:bi,s:bi*this.ds+along,d:dx*this.tz[bi]-dz*this.tx[bi]};}
  at(s,d=0,o={}){const N=this.N;let f=s/this.ds;f=((f%N)+N)%N;const i=Math.floor(f),j=(i+1)%N,t=f-i;const L=(a)=>a[i]+(a[j]-a[i])*t;let tx=L(this.tx),tz=L(this.tz);const l=Math.hypot(tx,tz);tx/=l;tz/=l;o.i=i;o.tx=tx;o.tz=tz;o.x=L(this.x)+tz*d;o.z=L(this.z)-tx*d;o.y=L(this.y);o.ty=L(this.ty);o.k=L(this.smK);o.line=L(this.line);o.bl=L(this.bl);o.br=L(this.br);return o;}
  dist(x,z){const q=this.locate(x,z);return Math.hypot(x-this.x[q.i],z-this.z[q.i]);}
}
