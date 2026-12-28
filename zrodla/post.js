// Lancuch filmowy: rozmycie ruchu z glebi, poswiata, promienie slonca, flara, tonacja, wyostrzanie
import * as THREE from 'three';
import {G} from './core.js';
import {HQ} from './hq.js';
const VF='varying vec2 vU; varying float vFl; uniform sampler2D dz; uniform float flS,asp; uniform vec2 sun; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); float fv=0.; if(flS>.001){ for(int i=0;i<8;i++){ float a=float(i)*2.4,r=.002+.0022*float(i); vec2 q=sun+vec2(cos(a)/asp,sin(a))*r; fv+=(q.x<0.||q.x>1.||q.y<0.||q.y>1.)?.5:step(.99999,textureLod(dz,q,0.).r); } fv/=8.; } vFl=fv; }';
const VS='varying vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }';
/* Niska i Srednia: krzywa AgX, nasycenie, kontrast i barwienie policzone raz do kostki 33x33x33; w klatce jeden odczyt zamiast calych rachunkow */
const LN=33;
function gradeLut(tex,sat,con,g,l){const D=tex.image.data,m=(a,b,c,M)=>[M[0]*a+M[3]*b+M[6]*c,M[1]*a+M[4]*b+M[7]*c,M[2]*a+M[5]*b+M[8]*c],A=[.842479,.0423282,.0423757,.0784336,.8784686,.0784336,.0792237,.0791661,.879143],B=[1.196879,-.0528969,-.0529716,-.0980209,1.151903,-.0980435,-.0990297,-.0989612,1.1510737],cl=x=>Math.min(1,Math.max(0,x)),lin=i=>{const u=Math.min(i/(LN-1),.9995)**2;return .5*u/(1-u);};
  const cv=v=>{const c=cl((Math.log2(Math.max(v,1e-10))+12.47393)/16.5),x=c*c,y=x*x;return Math.max(0,15.5*y*x-40.14*y*c+31.96*y-6.868*x*c+.4298*x+.1191*c-.00232)**1.30;};let o=0;
  for(let z=0;z<LN;z++)for(let y=0;y<LN;y++)for(let x=0;x<LN;x++){let c=m(lin(x),lin(y),lin(z),A).map(cv);let k=.2126*c[0]+.7152*c[1]+.0722*c[2];c=c.map(v=>k+(v-k)*1.28);c=m(...c,B).map(cl);k=.3*c[0]+.59*c[1]+.11*c[2];for(let i=0;i<3;i++){let v=(k+(c[i]-k)*sat-.5)*con+.5;v=v*g[i]+l[i]*(1-v)*(1-k);D[o++]=Math.round(cl(v)*255);}D[o++]=255;}tex.needsUpdate=true;}
export class Post{
  constructor(r){this.r=r;this.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));this.quad=new THREE.Mesh(g);this.quad.frustumCulled=false;this.sc=new THREE.Scene();this.sc.add(this.quad);
    const M=(fs,u,d={},vs=VS)=>new THREE.ShaderMaterial({vertexShader:vs,fragmentShader:'#define TL(s,u) textureLod(s,u,0.)\n'+fs,uniforms:u,defines:d,depthTest:false,depthWrite:false});this.M=M;
    this.mb=null;this.u={t:{value:null},d:{value:null},iVP:{value:new THREE.Matrix4()},pVP:{value:new THREE.Matrix4()},str:{value:1},px:{value:new THREE.Vector2()},edge:{value:0},ctr:{value:new THREE.Vector2(.5,.5)}};
    this.pre=M(`uniform sampler2D t; uniform vec2 px; uniform float th; varying vec2 vU; vec3 s(vec2 o){vec3 c=min(TL(t,vU+o*px).rgb,vec3(24.)); float l=max(c.r,max(c.g,c.b)); return c*smoothstep(th*.6,th*1.8,l)/(1.+l*.08);} void main(){ gl_FragColor=vec4((s(vec2(-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.)))*.25,1.); }`,{t:{value:null},px:{value:new THREE.Vector2()},th:{value:1}});
    this.dn=M(`uniform sampler2D t; uniform vec2 px; varying vec2 vU; void main(){ vec3 c=TL(t,vU).rgb*4.; c+=TL(t,vU+px).rgb+TL(t,vU-px).rgb+TL(t,vU+vec2(px.x,-px.y)).rgb+TL(t,vU-vec2(px.x,-px.y)).rgb; gl_FragColor=vec4(c/8.,1.); }`,{t:{value:null},px:{value:new THREE.Vector2()}});
    this.up=M(`uniform sampler2D t,b; uniform vec2 px; uniform float w; varying vec2 vU; void main(){ vec3 c=vec3(0.); c+=TL(t,vU+vec2(-px.x*2.,0.)).rgb+TL(t,vU+vec2(px.x*2.,0.)).rgb+TL(t,vU+vec2(0.,px.y*2.)).rgb+TL(t,vU-vec2(0.,px.y*2.)).rgb; c+=2.*(TL(t,vU+px).rgb+TL(t,vU-px).rgb+TL(t,vU+vec2(px.x,-px.y)).rgb+TL(t,vU-vec2(px.x,-px.y)).rgb); gl_FragColor=vec4(TL(b,vU).rgb+c/12.*w,1.); }`,{t:{value:null},b:{value:null},px:{value:new THREE.Vector2()},w:{value:1}});
    this.ray=M(`uniform sampler2D t,d; uniform vec2 sun; uniform float asp; varying vec2 vU; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} void main(){ vec2 dl=(sun-vU)/RS*.91; vec2 ip=mod(floor(gl_FragCoord.xy),4.); float bn=mod(ip.x*5.+ip.y*7.+floor(ip.x*.5)*2.,16.)/16.; vec2 p=vU+dl*bn; vec3 a=vec3(0.); float w=1.; for(int i=0;i<int(RS);i++){ vec2 q=clamp(p,0.,1.); float z=TL(d,q).r; vec3 c=min(TL(t,q).rgb,vec3(3.)); vec2 e=(q-sun)*vec2(asp,1.); a+=c*step(.99999,z)*smoothstep(.75,.0,length(e))*w; w*=pow(.955,20./RS); p+=dl; } gl_FragColor=vec4(a/RS,1.); }`,{t:{value:null},d:{value:null},sun:{value:new THREE.Vector2()},asp:{value:1}},{RS:'20.'});
    this.rb=M(`uniform sampler2D t; uniform vec2 px; varying vec2 vU; void main(){ vec3 c=vec3(0.); for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++) c+=TL(t,vU+(vec2(float(i),float(j))+.5)*px).rgb; gl_FragColor=vec4(c/16.,1.); }`,{t:{value:null},px:{value:new THREE.Vector2()}});
    this.fin=M(/* glsl */`
      #ifdef LUT
      uniform highp sampler3D lut;
      #endif
      uniform mat3 uWH; uniform vec3 uWE; uniform vec4 uWP; uniform sampler2D t,bl,ry,uNoise,dz; uniform float exp0,blS,ryS,uTime,sat,con,vig,asp,flS,drp,hit,fade,spd,dcut; uniform vec2 sun; uniform vec3 lift,gain,sunC; varying vec2 vU; varying float vFl;
      // krzywa filmowa AgX: jasne miejsca blakna jak na kliszy, zamiast wpadac w jaskrawe barwy
      vec3 agx(vec3 c){ c=mat3(.842479,.0423282,.0423757,.0784336,.8784686,.0784336,.0792237,.0791661,.879143)*c; c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.); vec3 x=c*c,y=x*x; c=15.5*y*x-40.14*y*c+31.96*y-6.868*x*c+.4298*x+.1191*c-.00232; float l=dot(c,vec3(.2126,.7152,.0722)); c=pow(max(c,0.),vec3(1.30)); c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.28); return clamp(mat3(1.196879,-.0528969,-.0529716,-.0980209,1.151903,-.0980435,-.0990297,-.0989612,1.1510737)*c,0.,1.); }
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
      #ifdef DR
      #ifdef LUT
      #define KD 2
      #define KG 2
      #define NG 2
      #else
      #define KD 3
      #define KG 3
      #define NG 3
      #endif
      float dl(vec2 p,float R,float sd){ float a=atan(p.y,p.x); return length(p*vec2(1.,.82+.14*sin(sd*40.)))-R*(1.+.16*sin(a*2.+sd*9.)+.09*sin(a*3.+sd*23.)); }
      /* szyba kokpitu: g = miejsce od osi wycieraczki (m), q = to samo miejsce widziane z fotela; krople siedza na prawdziwym ksztalcie szyby */
      void glass(vec2 uv,out vec2 g,out vec2 q){ vec3 d=uWH*vec3(uv,1.),p=uWE; float t=clamp((1.2212-p.y-.2208*p.z-.02*d.x*d.x)/max(d.y+.2208*d.z,.05),.15,4.); for(int i=0;i<NG;i++){ p=uWE+d*t; float x=clamp(p.x,-.95,.95),x2=x*x,k=-.051-.0863*p.z+.0798*p.z*p.z; float F=p.y-(1.1982-.1943*p.z-.0186*p.z*p.z+x2*k); float D=d.y+d.z*(.1943+.0372*p.z-x2*(-.0863+.1596*p.z))-2.*x*k*d.x; t=clamp(t-F/max(D,.05),.15,4.); } p=uWE+d*t; g=vec2(p.x,(1.69-p.z)*1.026); vec3 e=p-vec3(.36,.965,-.10); q=vec2(-e.x,e.y)/max(e.z,.08); }
      /* x: czas od ostatniego przejscia piora (poza lukiem 99 s), y: numer przejscia, z: odleglosc przed piorem (m) */
      /* pioro jezdzi z boku na bok: polowa drogi, dol, gora, pochylenie i podniesienie przy bokach jak W0 w wiper.js */
      const float WX=.68,WS0=.35,WS1=1.41,WK=.04,WL=.045;
      vec3 wiped(vec2 g){ if(uWP.x<0.)return vec3(99.,0.,0.); float c=g.x/(1.+WK*(WS1-g.y))/WX,x=.5+.5*c,s=g.y-WL*c*c; /* poza polem piora: y=odleglosc od jego brzegu */ if(s<WS0||s>WS1||x<0.||x>1.){ vec2 e=vec2((abs(c)-1.)*WX,max(WS0-s,s-WS1)); return vec3(99.,length(max(e,0.)),1.); } float ta=acos(1.-2.*x)/6.28318*uWP.y,T=uWP.y; float f=min(uWP.x/T,1.),X=.5-.5*cos(f*6.28318),ah=f<1.?(x-X)*(f<.5?1.:-1.)*2.*WX:9.; vec2 r=uWP.x>=T-ta?vec2(uWP.x-T+ta,1.):(uWP.x>=ta?vec2(uWP.x-ta,0.):vec2(uWP.x+uWP.z+ta,-1.)); return vec3(r.x,uWP.w*2.+r.y,ah); }
      /* krople na szybie: kazde przejscie piora kasuje je co do piksela, potem spadaja nowe w innych miejscach */
      vec2 rain(vec2 q,vec3 w,float amt,out float hi,out float sh){ hi=0.; sh=0.; vec2 o=vec2(0.); bool in_=w.x<90.;
        for(int k=0;k<KG;k++){ float fk=float(k),sc=k==0?19.:(k==1?37.:70.); vec2 P=q*sc+fk*3.7,i=floor(P); float id,age;
          if(in_){ id=w.y; age=w.x; } else { float r=h(i+fk*7.),t=uTime*(.07+.10*r)+r*13.; id=floor(t); age=min(fract(t)*9.,(1.-fract(t))*22.); }
          vec2 s=i+vec2(id*3.17,id*1.31+fk); float r2=h(s); if(r2>(in_?.66:.84)*amt)continue; float r3=h(s+9.4),born=in_?.22+r3*2.1:r3*.6; float gr=smoothstep(0.,.16,age-born); if(gr<=0.)continue;
          float r4=h(s+4.3); float R=(.13+.25*r4*r4)*(.55+.45*gr)*(in_?.62+.38*smoothstep(.2,2.2,age-born):1.); vec2 f=fract(P)-.5-(vec2(h(s+1.7),r3)-.5)*(1.-2.*R)*.9; vec2 n=f/R; n.x+=.16*sin(n.y*2.3+r4*20.); n.y*=.86+.2*r2; float d=dot(n,n); if(d>1.)continue;
          float a=smoothstep(1.,.72,d)*gr; o=mix(o,n*(.25+.75*d)*(.020+.55*R/sc),a); hi=max(hi*(1.-a),a*smoothstep(.42,.05,length(n-vec2(-.34,.40)))); sh=mix(sh,smoothstep(.25,1.,d)*(.45+.55*n.y)-.28*smoothstep(.1,-.9,n.y),a); }
        /* struzki pchane w gore szyby przez ped powietrza, tylko tam, gdzie pioro nie siega */
        if(!in_){ vec2 G=vec2(8.,1.9),u=q*G; float c=floor(u.x),r=h(vec2(c,4.)); u.y-=uTime*(.22+.40*r)-r*7.; float r2=h(vec2(c,floor(u.y))); if(r2>.5){ vec2 f=fract(u)-vec2(.5+(r2-.75)*.8,.80); f.x+=.05*sin(q.y*37.+r2*20.); float tr=smoothstep(.060,.0,abs(f.x))*smoothstep(-.7,-.05,f.y)*step(f.y,0.); o.x+=f.x*tr*.12; sh+=tr*.22*sign(f.x)*smoothstep(0.,.02,abs(f.x)); vec2 n=f*vec2(9.,9.*G.x/G.y*.5); float d=dot(n,n); if(d<1.){ float a=smoothstep(1.,.7,d); o=mix(o,n*.025,a); hi=max(hi,a*smoothstep(.45,.05,length(n-vec2(-.3,.4)))); sh=mix(sh,n.y*.5,a); } } }
        /* wal wody pchany przed piorem i cienki film tuz za nim */
        else { float L=.012+.016*h(vec2(floor(q.x*60.),floor(q.y*60.))); float e=smoothstep(L,.004,w.z)*step(0.,w.z); if(e>0.){ o+=vec2(.004,.012)*e*sin(w.z*330.); hi=max(hi,e*.38); sh=mix(sh,.25,e*.5); } float fm=exp(-w.x*11.); o.y+=fm*.0016*sin(q.x*190.+q.y*70.); }
        /* brzeg pola: tu pioro odklada zebrana wode */ if(uWP.x>=0.){ float e=smoothstep(.026,.0,abs(w.y-.012))*step(99.,w.x)*w.z; if(e>0.){ o+=vec2(.003,.010)*e; sh=mix(sh,.35*sin(q.x*150.),e*.5); hi=max(hi,e*.22); } }
        return o; }
      vec2 dropl(vec2 P,float dens,float up,float bld,out float m){ m=0.; vec2 o=vec2(0.);
        for(int k=0;k<KD;k++){ float sc=k==0?13.:(k==1?24.:47.); vec2 q=P*sc+float(k)*3.7; vec2 i=floor(q); float r=h(i+float(k)*7.); float t=uTime*(.10+r*.16)+r*13.,ft=fract(t),id=floor(t); float r2=h(i+id*3.1+float(k)),r3=h(i+9.+id); vec2 f=fract(q)-.5-(vec2(h(i+id),h(i+3.+id))-.5)*.62; float R=(.05+.16*r2*r2)*smoothstep(1.,.8,ft)*smoothstep(0.,.03,ft)*smoothstep(r3*.75,r3*.75+.25,bld); if(R<.012)continue; float d=dl(f,R,r2); float a=smoothstep(.012,-.02,d)*step(dens,r2); vec2 n=f/max(R,.02); o+=n*a*(.35+dot(n,n)*.65)*.62/sc; m=max(m,a*smoothstep(.55,.0,length(n-vec2(-.30,.42)))*.8); }
        /* struzki: w dol obiektywu albo w gore szyby, gdy pcha je ped powietrza */ { vec2 G=vec2(9.,2.2); vec2 q=P*G; q.y*=up; float c=floor(q.x),r=h(vec2(c,4.)); q.y+=uTime*(.16+.22*r)*(up<0.?2.2:1.)+r*7.; float i=floor(q.y); float r2=h(vec2(c,i)); if(r2>.55){ vec2 f=fract(q)-vec2(.5+(r2-.77)*.9,.30); f.x+=.05*sin(P.y*37.+r2*20.)*step(0.,f.y); vec2 p=f/G*9.; float R=(.10+.07*r2)*smoothstep(.45,.9,bld); if(R>.03){ float d=dl(p,R,r2); float a=smoothstep(.014,-.02,d); vec2 n=p/R; n.y*=up; o+=n*a*.058; m=max(m,a*smoothstep(.5,.0,length(n-vec2(-.3,.4)))*.7); float tr=smoothstep(.055,.0,abs(f.x))*smoothstep(.62,.05,f.y)*step(0.,f.y); o.x+=f.x*tr*.05; } } }
        return o; }
      #endif
      void main(){ vec2 uv=vU; float dm=0.,hi=0.,sh=0.,mist=0.;
        #ifdef DR
        if(drp>.01&&TL(dz,uv).r>dcut){ vec2 o; if(drp>1.){ vec2 g,q; glass(uv,g,q); vec3 w=wiped(g); o=rain(q,w,drp-1.,hi,sh)*vec2(1./asp,1.)*.9; mist=w.x>90.?1.:smoothstep(.4,3.,w.x)*.5; if(dot(o,o)>1e-9){ vec2 v=uv-o; if(TL(dz,v).r>dcut)uv=v; } } else { o=dropl(uv*vec2(asp,1.),.62,1.,1.,dm); uv-=o*drp; dm*=drp*.5; } }
        #endif
        vec2 c0=(uv-.5); float r2=dot(c0,c0); vec2 ca=c0*r2*.0035*(1.+spd*1.6); if(dcut>0.&&TL(dz,uv).r<dcut)ca=vec2(0.); vec4 b0=TL(t,uv); vec3 c=b0.rgb; /* aberracja tylko przy brzegach */ if(r2>.05)c.rb=vec2(TL(t,uv+ca).r,TL(t,uv-ca).b); if(dm>0.)c+=dm*(.55*dot(c,vec3(.33))+.03); if(mist+hi+abs(sh)>0.){ /* mokra szyba: ciemny brzeg i jasny odblask kropli, lekkie zmleczenie */ float lm=dot(c,vec3(.33)); c=mix(c,vec3(lm*1.02+.012),mist*.26); c*=clamp(1.-.62*sh,.3,1.5); c+=hi*(.75*lm+.07); }
        c+=TL(bl,uv).rgb*blS; if(ryS>0.)c+=TL(ry,uv).rgb*ryS*vec3(1.,.80,.55);
        float fv=vFl; if(flS*fv>.001){ vec2 a=vec2(asp,1.); vec2 p=(uv-.5)*a,s=(sun-.5)*a; vec3 f=vec3(0.); float ds=length(p-s); f+=sunC*.22*exp(-ds*3.2); f+=sunC*.35*exp(-abs(p.y-s.y)*110.)*exp(-abs(p.x-s.x)*3.2)*.45;
          float an=atan(p.y-s.y,p.x-s.x); f+=sunC*.11*exp(-ds*8.)*pow(abs(sin(an*5.+.3)),40.)*3.; f+=sunC*.05*exp(-ds*6.)*pow(abs(sin(an*13.+1.)),30.)*2.; vec2 g1=p+s*.45,g2=p+s*.9,g3=p-s*.35,g4=p+s*1.5; f+=vec3(.9,.35,.15)*.05*smoothstep(.10,.085,length(g1))*(.4+length(g1)*6.); f+=vec3(.2,.55,.35)*.035*smoothstep(.17,.15,length(g2)); f+=vec3(.35,.4,.9)*.045*smoothstep(.045,.03,length(g3)); f+=vec3(.9,.6,.3)*.03*smoothstep(.26,.22,length(g4))*smoothstep(.12,.24,length(g4)); c+=f*flS*fv; }
        c*=exp0; c*=1.-vig*smoothstep(.10,.62,r2*1.35); 
        #ifdef LUT
        c=max(c,0.)*2.05; c=texture(lut,sqrt(c/(c+.5))*(32./33.)+.5/33.).rgb;
        #else
        c=agx(c*2.05); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,sat); c=(c-.5)*con+.5; c=c*gain+lift*(1.-c)*(1.-l);
        #endif
        c+=(h(gl_FragCoord.xy+fract(uTime)*91.)-.5)*.016; c=mix(c,vec3(.6,.05,.02),hit*r2*1.2); c*=fade; gl_FragColor=vec4(clamp(c,0.,1.),dot(clamp(c,0.,1.),vec3(.3,.59,.11))); }`,
      {lut:{value:null},t:{value:null},bl:{value:null},ry:{value:null},dz:{value:null},uNoise:G.uNoise,exp0:{value:1},blS:{value:.05},ryS:{value:0},uTime:G.uTime,sat:{value:1},con:{value:1.05},vig:{value:.35},asp:{value:1},flS:{value:0},uWH:{value:new THREE.Matrix3()},uWE:{value:new THREE.Vector3()},uWP:{value:new THREE.Vector4(-1,1,1,0)},drp:{value:0},dcut:{value:0},hit:{value:0},fade:{value:1},spd:{value:0},sun:{value:new THREE.Vector2()},lift:{value:new THREE.Vector3()},gain:{value:new THREE.Vector3(1,1,1)},sunC:{value:new THREE.Vector3(1,.7,.4)}},{},VF);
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
    const main=R(w,h,{type:H,samples:Q.msaa,stencilBuffer:true,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});main.depthTexture=new THREE.DepthTexture(main.width,main.height,THREE.UnsignedInt248Type);main.depthTexture.format=THREE.DepthStencilFormat;this.rt.main=main;this.rt.mb=R(w,h);this.rt.ldr=R(w,h,{depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});
    this.b=[];this.c=[];let a=w/2,b=h/2;const n=Q.lvl===0?4:5;for(let i=0;i<n;i++){this.b.push(R(a,b));if(i<n-1)this.c.push(R(a,b));a/=2;b/=2;}
    if(Q.rays){const rs=Q.lvl<2?'10.':'20.';if(this.ray.defines.RS!==rs){this.ray.defines.RS=rs;this.ray.needsUpdate=true;}this.rt.ray=R(w/4,h/4);this.rt.ray2=R(w/4,h/4);}this.w=main.width;this.h=main.height;this.Q=Q;if(Q.lvl>1){this.hq??=new HQ(this.M,(m,t)=>this.pass(m,t));this.hq.setup(R,this.w,this.h,Q);}else{this.hq?.dispose();this.hq=null;}
    this.mb?.dispose();this.mb=this.M(/* glsl */`uniform sampler2D t,d; uniform mat4 iVP,pVP; uniform float str,edge; uniform vec2 px,ctr; varying vec2 vU; float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      void main(){ vec4 c=TL(t,vU); float z=TL(d,vU).r; vec4 p=iVP*vec4(vec3(vU,z)*2.-1.,1.); p/=p.w; vec4 q=pVP*p; vec2 o=q.xy/q.w*.5+.5; vec2 v=(vU-o)*str; float r=length((vU-ctr)*vec2(1.,.8)); v+=(vU-ctr)*edge*smoothstep(.30,.85,r); 
        float l=length(v); float mx=.075; if(l>mx)v*=mx/l; v*=c.a; if(l*c.a<px.x*.7){gl_FragColor=vec4(min(c.rgb,vec3(30.)),c.a);return;} float j=h(gl_FragCoord.xy)-.5; vec3 a=min(c.rgb,vec3(30.)); float w=1.; for(int i=0;i<N;i++){ float f=(float(i)+.5+j)/float(N)-.5; vec4 s=TL(t,clamp(vU+v*f,0.,1.)); float k=mix(.02,1.,smoothstep(.0,.6,s.a)); a+=min(s.rgb,vec3(12.))*k; w+=k; } gl_FragColor=vec4(a/w,c.a); }`,this.u,{N:Q.mb});
    this.first=true;
  }
  dispose(){for(const k in this.rt)this.rt[k]?.dispose();for(const x of[...(this.b||[]),...(this.c||[])])x.dispose();this.rt={};}
  pass(m,t){this.quad.material=m;this.r.setRenderTarget(t);this.r.render(this.sc,this.cam);}
  render(cam,o){const r=this.r,rt=this.rt,w=this.w,h=this.h;
    const VP=new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);const VPu=VP;let hdr=rt.main.texture;const iVP=VP.clone().invert();if(this.hq){this.hq.unjitter(cam);VPu.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);}const cut=this.first||o.cut;if(cut){this.pVP.copy(VPu);this.first=false;}
    if(this.hq){const q=o.hq;hdr=this.hq.run(rt.main,cam,{...q,iVP,pVP:this.pVP,cut});}
    const u=this.u;u.t.value=hdr;u.d.value=rt.main.depthTexture;u.iVP.value.copy(iVP);u.pVP.value.copy(this.pVP);u.str.value=o.shutter;u.edge.value=o.edge;u.px.value.set(1/w,1/h);u.ctr.value.set(.5,o.cy??.5);this.pass(this.mb,rt.mb);this.pVP.copy(VPu);
    const P=this.pre.uniforms;P.t.value=rt.mb.texture;P.px.value.set(1/w,1/h);P.th.value=o.th;this.pass(this.pre,this.b[0]);
    for(let i=1;i<this.b.length;i++){const s=this.b[i-1];this.dn.uniforms.t.value=s.texture;this.dn.uniforms.px.value.set(1/s.width,1/s.height);this.pass(this.dn,this.b[i]);}
    let last=this.b[this.b.length-1];for(let i=this.b.length-2;i>=0;i--){const U=this.up.uniforms;U.t.value=last.texture;U.b.value=this.b[i].texture;U.px.value.set(.5/last.width,.5/last.height);U.w.value=1.1;this.pass(this.up,this.c[i]);last=this.c[i];}
    if((this.Q.lvl<2)!==!!this.fin.defines.LUT){if(this.Q.lvl<2){this.fin.defines.LUT=1;if(!this.fin.uniforms.lut.value){const t=new THREE.Data3DTexture(new Uint8Array(LN**3*4),LN,LN,LN);t.minFilter=t.magFilter=THREE.LinearFilter;this.fin.uniforms.lut.value=t;}}else delete this.fin.defines.LUT;this.fin.needsUpdate=true;}if(!!o.rm!==!!this.fin.defines.DR){if(o.rm)this.fin.defines.DR=1;else delete this.fin.defines.DR;this.fin.needsUpdate=true;}const F=this.fin.uniforms;F.ryS.value=0;if(rt.ray&&o.sun&&o.rays>0){const R=this.ray.uniforms;R.t.value=rt.main.texture;R.d.value=rt.main.depthTexture;R.sun.value.copy(o.sun);R.asp.value=w/h;this.pass(this.ray,rt.ray);this.rb.uniforms.t.value=rt.ray.texture;this.rb.uniforms.px.value.set(1/rt.ray.width,1/rt.ray.height);this.pass(this.rb,rt.ray2);F.ry.value=rt.ray2.texture;F.ryS.value=o.rays;}else F.ry.value=this.b[0].texture;
    F.t.value=rt.mb.texture;F.dz.value=rt.main.depthTexture;F.bl.value=last.texture;F.asp.value=w/h;F.flS.value=o.flare;if(o.sun)F.sun.value.copy(o.sun);for(const k of['exp0','blS','sat','con','vig','drp','hit','fade','spd','dcut'])if(o[k]!==undefined)F[k].value=o[k];if(o.wip){F.uWH.value.copy(o.wip.H);F.uWP.value.copy(o.wip.P);F.uWE.value.copy(o.wip.E);}if(o.lift)F.lift.value.set(...o.lift);if(o.gain)F.gain.value.set(...o.gain);if(this.fin.defines.LUT){const g=F.gain.value.toArray(),l=F.lift.value.toArray(),k=[F.sat.value,F.con.value,...g,...l].join();if(k!==this.lk){this.lk=k;gradeLut(F.lut.value,F.sat.value,F.con.value,g,l);}}this.pass(this.fin,rt.ldr);
    this.out.uniforms.t.value=rt.ldr.texture;this.out.uniforms.px.value.set(1/w,1/h);this.out.uniforms.shp.value=o.shp??.14;this.pass(this.out,null);
  }
}
