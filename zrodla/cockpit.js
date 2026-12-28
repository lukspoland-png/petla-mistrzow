// Kokpit: deska z karbonu, wyswietlacz, kierownica GT z przyciskami, dlonie w rekawicach, lusterka, klatka
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {G,patch,canvasTex,strip,smooth,clamp,lerp,keepMask} from './core.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
export async function makeCockpit(Q){
  const root=new THREE.Group();const PV='varying vec3 vO; varying vec3 vON;',V0='vO=position; vON=normal;';
  // swiatlo kabiny: poswiata wyswietlacza i lampka pod dachem, zeby wnetrze bylo czytelne noca i w deszczu
  const cab={uDisp:{value:V(0,0,0)},uCab:{value:new THREE.Color(0,0,0)},uCab2:{value:new THREE.Color(0,0,0)}};
  const CAB='{ vec3 nw=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 dd=uDisp-wPos; float d2=dot(dd,dd); outgoingLight+=diffuseColor.rgb*(uCab*max(dot(nw,dd)/sqrt(d2)*.8+.2,0.)*.045/(.03+d2)+uCab2*(.45+.55*nw.y)); }';
  const mat=(p,map='',o={})=>patch(new THREE.MeshStandardMaterial(p),{mask:0,vc:true,pv:PV,v0:V0,map,...o,u:{...cab,...(o.u||{})},end:CAB,pf:PV+'uniform vec3 uDisp,uCab,uCab2;'+(o.pf||'')});
  // splot karbonu 2x2 z anizotropowym polyskiem nici
  const weave=(sc)=>/* glsl */`vec3 an=abs(vON); vec3 q3=vO*${sc}.; vec2 cq=an.y>.62?q3.xz:(an.x>.62?q3.zy:q3.xy); vec2 ci=floor(cq); float ck=step(1.5,mod(ci.x+ci.y,4.)); vec2 cf=fract(cq); float wv=ck>.5?cos((cf.x-.5)*3.1):cos((cf.y-.5)*3.1); float cfd=clamp(1.25-max(fwidth(cq).x,fwidth(cq).y)*1.6,0.,1.); vec3 rv=reflect(normalize(wPos-cameraPosition),normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz)); float sh=ck>.5?rv.x:rv.z; float thr=mix(.5,wv*(.55+.45*sh*(ck>.5?1.:-1.)),cfd); float ov=ck>.5?fract((ci.y+cf.y+ci.x)*.5):fract((ci.x+cf.x+ci.y)*.5); thr*=mix(1.,.72+.42*sin(ov*3.1416),cfd); diffuseColor.rgb*=.22+1.6*thr*thr;`;
  const carbon=mat({color:0x1c1d20,roughness:.25,metalness:.0,envMapIntensity:1.15,side:2},weave(400),{rough:'roughnessFactor=mix(.62,.40,thr);',end:'{ float lm=dot(outgoingLight,vec3(.333)); outgoingLight*=.22/(.22+max(lm-.03,0.)); }'});
  const carbonM=mat({color:0x17181a,roughness:.5,metalness:.0,envMapIntensity:.75,side:2},weave(340),{rough:'roughnessFactor=mix(.72,.50,thr);',end:'{ float lm=dot(outgoingLight,vec3(.333)); outgoingLight*=.22/(.22+max(lm-.03,0.)); }'});
  const rubber=mat({color:0x161618,roughness:.7,envMapIntensity:1.3},`float gr=texture2D(uNoise,vO.xy*9.+vO.z*7.).b; diffuseColor.rgb*=.7+.6*gr;`);
  const plastic=mat({color:0x141517,roughness:.38,envMapIntensity:1.3,side:2}),alu=mat({color:0x8b8f94,roughness:.32,metalness:1}),dark=mat({color:0x050506,roughness:.9,envMapIntensity:.3,side:2});
  const suede=mat({color:0x1b1b1e,roughness:.92,envMapIntensity:1.1,side:2},`float gr=texture2D(uNoise,vO.xz*5.).b*.6+texture2D(uNoise,vO.xz*23.).a*.4; diffuseColor.rgb*=.6+.7*gr;`);
  const add=(g,m,p=root)=>{const o=new THREE.Mesh(g,m);o.frustumCulled=false;o.receiveShadow=true;p.add(o);return o;};
  const bx=(w,h,d,x,y,z,rx=0,ry=0,rz=0,r=0)=>{let g;if(r){const s=new THREE.Shape();const a=w/2-r,b=h/2-r;s.absarc(a,b,r,0,Math.PI/2);s.absarc(-a,b,r,Math.PI/2,Math.PI);s.absarc(-a,-b,r,Math.PI,1.5*Math.PI);s.absarc(a,-b,r,1.5*Math.PI,2*Math.PI);g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:r*.25,bevelThickness:r*.25,bevelSegments:2,curveSegments:5});g.translate(0,0,-d/2);}else g=new THREE.BoxGeometry(w,h,d);g.applyMatrix4(new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),V(1,1,1)));return g;};
  const cyl=(r,h,x,y,z,rx=Math.PI/2,r2=r,n=24)=>{const g=new THREE.CylinderGeometry(r2,r,h,n);g.rotateX(rx);g.translate(x,y,z);return g;};
  const mg=a=>mergeGeometries(a.map(g=>{if(!g.index)g.setIndex([...Array(g.attributes.position.count).keys()]);for(const k in g.attributes)if(!['position','normal','uv'].includes(k))g.deleteAttribute(k);return g;}));
  const DX=.36; // os kierowcy
  // drobne kolorowe czesci: jeden material, kolor i symbol zapisane w wierzcholkach
  const ic=canvasTex(2048,128,(c)=>{c.fillStyle='#000';c.fillRect(0,0,2048,128);c.strokeStyle=c.fillStyle='#fff';c.lineWidth=9;c.lineCap='round';c.lineJoin='round';const ln=(...p)=>{c.beginPath();for(let i=0;i<p.length;i+=2)i?c.lineTo(p[i],p[i+1]):c.moveTo(p[0],p[1]);c.stroke();},arc=(x,y,r,a=0,b=7)=>{c.beginPath();c.arc(x,y,r,a,b);c.stroke();};
    const f=[()=>arc(64,64,30),()=>{ln(64,28,64,100);ln(28,64,100,64);},()=>ln(28,64,100,64),()=>ln(74,20,42,68,84,62,54,108),()=>{for(let k=0;k<3;k++)ln(56,40+k*24,104,40+k*24);c.beginPath();c.arc(50,64,30,1.57,4.71);c.fill();},()=>ln(36,88,64,36,92,88,36,88),()=>{arc(64,64,30,-2.4,2.0);ln(64,64,64,28);},
      ()=>{for(let k=0;k<3;k++){c.beginPath();c.ellipse(64+Math.cos(k*2.09)*22,64+Math.sin(k*2.09)*22,22,12,k*2.09,0,7);c.fill();}},()=>{ln(64,24,38,74);ln(64,24,90,74);arc(64,78,27,0,3.14);},()=>{ln(36,104,36,26,96,26,82,46,96,66,36,66);},()=>{arc(64,64,17);for(let k=0;k<8;k++)ln(64+Math.cos(k*.785)*29,64+Math.sin(k*.785)*29,64+Math.cos(k*.785)*42,64+Math.sin(k*.785)*42);},()=>{ln(26,42,102,42,102,94,26,94,26,42);ln(44,30,44,42);ln(84,30,84,42);},()=>ln(34,76,64,44,94,76),()=>ln(34,48,64,80,94,48),()=>{arc(64,100,62,-2.4,-.75);ln(64,100,92,48);},()=>{ln(64,24,64,74);arc(64,88,15);}];f.forEach((q,i)=>{c.save();c.translate(i*128,0);q();c.restore();});},{srgb:false});
  const colM=mat({color:0xffffff,roughness:.36,vertexColors:true},'',{u:{tI:{value:ic}},pf:'uniform sampler2D tI; varying vec4 vB;',rough:'if(vB.z>=0.&&max(abs(vB.x),abs(vB.y))<1.){ vec2 du=vec2((vB.z+vB.x*.42+.5)/16.,vB.y*.42+.5); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66),texture2D(tI,du).r); }',emi:'totalEmissiveRadiance+=vColor.rgb*max(vB.w,0.);'});
  {const o=colM.onBeforeCompile;colM.onBeforeCompile=s=>{o(s);s.vertexShader=s.vertexShader.replace('varying vec3 vO;','attribute vec4 aB; varying vec4 vB; varying vec3 vO;').replace('vO=position;','vO=position; vB=aB;');};}
  /** g – ksztalt, hex – kolor, em – swiecenie, n – numer symbolu, [cx,cy,r] – srodek i rozmiar symbolu */
  const col=(g,hex,em=0,n=-1,c=null)=>{const p=g.attributes.position,k=p.count,a=new Float32Array(k*3),b=new Float32Array(k*4),q=new THREE.Color(hex),nn=g.attributes.normal;for(let i=0;i<k;i++){a.set([q.r,q.g,q.b],i*3);const top=n>=0&&nn.getZ(i)<-.35;b.set([c?-(p.getX(i)-c[0])/c[2]:0,c?(p.getY(i)-c[1])/c[2]:0,top?n:-1,em],i*4);}g.setAttribute('color',new THREE.BufferAttribute(a,3));g.setAttribute('aB',new THREE.BufferAttribute(b,4));return g;};
  const keep=o=>{o.userData.keep=true;return o;};
  const screw=(x,y,z,r=.0055,rx=Math.PI/2)=>[cyl(r,.005,x,y,z,rx,r*.86,10)];
  // ---- deska ----
  {const bump=x=>Math.pow(Math.max(0,Math.cos(clamp((x-DX)/.27,-1,1)*Math.PI/2)),.55);const rows=[],rows2=[];const n=72;
    for(let i=0;i<=n;i++){const x=.94-1.88*i/n;const b=bump(x),k=Math.abs(x)/.94;const lip=.765+.075*b-.035*k*k,zl=.66-.045*b+.10*k*k;const zb=1.58-.42*k*k;
      rows.push([[x,.795-.02*k,zb],[x,.805+.012*b,zb-.25],[x,.80+.032*b-.015*k,zl+.32],[x,lip+.012,zl+.10],[x,lip+.004,zl+.02],[x,lip-.008,zl],[x,lip-.022,zl+.006]]);
      const inn=b>.02?1:0;rows2.push([[x,lip-.018,zl+.006],[x,lip-.03,zl+.06*inn+.012],[x,.655,zl+.09*inn+.015],[x,.60,zl+.03],[x,.36,zl+.12]]);}
    add(strip(rows,(i,j)=>[i,j],false),carbonM);add(strip(rows2,(i,j)=>[i,j],false),carbon);
    // krawedz z kedera
    const ed=[];for(let i=0;i<=n;i++){const x=.94-1.88*i/n,b=bump(x),k=Math.abs(x)/.94;ed.push(V(x,.765+.075*b-.035*k*k-.010,.66-.045*b+.10*k*k-.001));}add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ed),120,.0052,8),rubber);
    // kratki nawiewu i sruby

    const scr=[];for(let i=0;i<14;i++){const x=.88-i*.135;if(Math.abs(x-DX)<.24)continue;const k=Math.abs(x)/.94;scr.push(cyl(.0055,.006,x,.70,.688+.10*k*k-.005,Math.PI/2,.0045,12));}add(mg(scr),alu);}
  // ---- wyswietlacz ----
  const DK=Q.lvl>1?.75:.625;const cv=document.createElement('canvas');cv.width=1024*DK;cv.height=400*DK;const scT=new THREE.CanvasTexture(cv);scT.colorSpace=THREE.NoColorSpace;scT.generateMipmaps=false;scT.minFilter=THREE.LinearFilter;scT.anisotropy=1; // bez mipmap i bez przeliczania barw: wysylka obrazu deski byla glownym hamulcem kokpitu
  const disp=new THREE.Group();disp.position.set(DX,.779,.600);disp.rotation.set(-.20,Math.PI,0,'YXZ');root.add(disp); // patrzy na kierowce (-z)
  add(bx(.372,.152,.016,0,0,-.012,0,0,0,.012),plastic,disp);
  const sm=new THREE.MeshBasicMaterial({map:scT,color:new THREE.Color(1.25,1.25,1.25)});const scr=keep(new THREE.Mesh(new THREE.PlaneGeometry(.358,.140),sm));scr.position.z=.0025;scr.frustumCulled=false;disp.add(scr);
  sm.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','vec2 qx=dFdx(vMapUv)*.25,qy=dFdy(vMapUv)*.25; vec3 sc4=texture2D(map,vMapUv+qx+qy*.5).rgb+texture2D(map,vMapUv-qx-qy*.5).rgb+texture2D(map,vMapUv+qy-qx*.5).rgb+texture2D(map,vMapUv-qy+qx*.5).rgb; diffuseColor.rgb*=pow(sc4*.25,vec3(2.2));').replace('#include <opaque_fragment>','#include <opaque_fragment>\ngl_FragColor.a=0.;');};sm.customProgramCacheKey=()=>'ekran';
  // obudowa zegarow: wywinieta karbonowa oslona, kolnierz i sruby
  {const rr=(w,h,r,dy=0)=>{const s=new THREE.Shape();const a=w/2-r,b=h/2-r;s.absarc(a,b+dy,r,0,Math.PI/2);s.absarc(-a,b+dy,r,Math.PI/2,Math.PI);s.absarc(-a,-b+dy,r,Math.PI,1.5*Math.PI);s.absarc(a,-b+dy,r,1.5*Math.PI,2*Math.PI);s.closePath();return s;};
    const o=rr(.468,.206,.078,.006);o.holes.push(rr(.384,.166,.020));const g=new THREE.ExtrudeGeometry(o,{depth:.030,bevelEnabled:true,bevelSize:.005,bevelThickness:.007,bevelSegments:4,curveSegments:18});g.translate(0,0,-.022);add(g,carbon,disp);
    const h=rr(.478,.214,.082,.008);h.holes.push(rr(.460,.196,.074,.008));const hg=new THREE.ExtrudeGeometry(h,{depth:.052,bevelEnabled:true,bevelSize:.002,bevelThickness:.003,bevelSegments:2,curveSegments:18});hg.translate(0,0,-.040);add(hg,rubber,disp);
    const q=[];for(const x of[-.212,.212])for(const y of[-.045,.055])q.push(...screw(x,y,.018,.0048));add(mg(q),alu,disp);
    for(const k of[1,-1])add(col(cyl(.0042,.004,k*.214,.005,.017),k>0?0x18c04a:0xd08a10,2.2),colM,disp);}
  // diody zmiany biegow
  const leds=[];for(let i=0;i<10;i++){const m=new THREE.MeshBasicMaterial({color:0x050505});maskBasic(m);const o=new THREE.Mesh(new THREE.BoxGeometry(.017,.0055,.004),m);o.position.set((i-4.5)*.024,.0745,.0035);o.frustumCulled=false;keep(o);disp.add(o);leds.push(m);}
  // ---- kierownica ----
  const wheel=new THREE.Group();const tilt=new THREE.Group();tilt.position.set(DX,.640,.43);tilt.rotation.x=.36;tilt.add(wheel);root.add(tilt); // lokalnie: x lewo, y gora, -z do kierowcy
  {const s=new THREE.Shape();const pt=[[0,.032],[.050,.036],[.082,.066],[.108,.084],[.132,.078],[.142,.052],[.136,.015],[.128,-.03],[.122,-.066],[.096,-.092],[.055,-.100],[0,-.102]];const full=[...pt,...pt.slice(1,-1).reverse().map(p=>[-p[0],p[1]])];s.moveTo(...full[0]);s.splineThru(full.slice(1).concat([full[0]]).map(p=>new THREE.Vector2(...p)));
    for(const k of[1,-1]){const h=new THREE.Path();h.moveTo(k*.104,-.012);h.bezierCurveTo(k*.090,-.012,k*.084,-.030,k*.086,-.046);h.bezierCurveTo(k*.088,-.066,k*.104,-.070,k*.109,-.056);h.bezierCurveTo(k*.114,-.04,k*.116,-.012,k*.104,-.012);s.holes.push(h);}
    const g=new THREE.ExtrudeGeometry(s,{depth:.014,bevelEnabled:true,bevelSize:.0035,bevelThickness:.0035,bevelSegments:3,curveSegments:40});g.translate(0,0,-.007);add(g,carbon,wheel);
    // uchwyty: grube, profilowane
    for(const k of[1,-1]){const c=new THREE.CatmullRomCurve3([V(k*.088,.080,0),V(k*.122,.092,-.002),V(k*.146,.070,-.004),V(k*.149,.030,-.004),V(k*.143,-.012,-.003),V(k*.137,-.055,-.002),V(k*.116,-.094,0),V(k*.085,-.100,0)]);const t=new THREE.TubeGeometry(c,64,.0165,14);const p=t.attributes.position;for(let i=0;i<=64;i++){const u=i/64;const r=.72+.40*smooth(0,.22,u)*(1-smooth(.80,1,u))+.05*Math.cos(u*38)*smooth(.3,.4,u)*(1-smooth(.65,.75,u));const o=c.getPointAt(u);for(let j=0;j<=14;j++){const q=i*15+j;p.setXYZ(q,o.x+(p.getX(q)-o.x)*r,o.y+(p.getY(q)-o.y)*r,o.z+(p.getZ(q)-o.z)*r*1.12);}}t.computeVertexNormals();add(t,rubber,wheel);
      // pokrywy przyciskow
      const h=new THREE.Shape();h.moveTo(k*.052,.030);h.bezierCurveTo(k*.070,.050,k*.088,.076,k*.112,.074);h.bezierCurveTo(k*.130,.066,k*.128,.01,k*.121,-.004);h.bezierCurveTo(k*.108,-.012,k*.088,-.01,k*.078,-.028);h.bezierCurveTo(k*.07,-.05,k*.05,-.05,k*.048,-.03);h.closePath();const hg=new THREE.ExtrudeGeometry(h,{depth:.006,bevelEnabled:true,bevelSize:.002,bevelThickness:.002,bevelSegments:2,curveSegments:14});hg.translate(0,0,-.018);add(hg,plastic,wheel);
      // lopatki
      add(bx(.052,.075,.004,k*.100,.022,.030,0,k*.25,k*.12,.008),carbon,wheel);}
    // przyciski: pierscien + kapsel + symbol
    const B=[[.062,.022,0xb01208,1],[.084,.046,0xc08a08,2],[.108,.058,0x15171a,3],[.106,.034,0xa50f08,4],[.086,.018,0x0c4aa0,5],[.108,.010,0x0a6a28,6],[.062,-.004,0xc08a08,7]];

    const rings=[],wells=[];for(const k of[1,-1])for(const[x,y,c,n]of B){const X=k*x;rings.push((()=>{const g=new THREE.TorusGeometry(.0088,.0016,8,24);g.translate(X,y,-.0205);return g;})());wells.push(cyl(.0085,.004,X,y,-.0195));const cc=k<0?[0x0c4aa0,0x0a6a28,0xa50f08,0x15171a,0xc08a08,0x8a8c8e,0xb01208][n-1]:c;const cap=new THREE.SphereGeometry(.0069,18,8,0,6.283,0,1.25);cap.rotateX(-Math.PI/2);cap.scale(1,1,.55);cap.translate(X,y,-.0205);add(col(cap,cc,.14,n-1,[X,y,.0068]),colM,wheel);}
    add(mg(rings),alu,wheel);add(mg(wells),dark,wheel);
    // pokretla z podzialka
    const kt=canvasTex(256,256,(c)=>{c.fillStyle='#0b0b0c';c.beginPath();c.arc(128,128,128,0,7);c.fill();c.strokeStyle='#d8d8d4';for(let i=0;i<24;i++){const a=i/24*6.283;c.lineWidth=i%2?3:7;c.beginPath();c.moveTo(128+Math.cos(a)*(i%2?104:96),128+Math.sin(a)*(i%2?104:96));c.lineTo(128+Math.cos(a)*120,128+Math.sin(a)*120);c.stroke();}c.strokeStyle='#b01208';c.lineWidth=9;c.beginPath();c.arc(128,128,122,-.5,.6);c.stroke();});
    const km=mat({map:kt,roughness:.5},'',{keepMap:true});for(const[x,y,r,cc]of[[.043,-.066,.0195,0x1a1c1f],[-.043,-.066,.0195,0x1a1c1f],[0,-.082,.0125,0x7c0d07]]){const d=new THREE.CircleGeometry(r,40);d.rotateY(Math.PI);d.translate(x,y,-.0112);add(d,km,wheel);add(col(mg([cyl(r*.60,.013,x,y,-.017,-Math.PI/2,r*.52,20),bx(r*.16,r*1.05,.004,x,y,-.0245)]),cc),colM,wheel);const p=bx(r*.10,r*.45,.002,x,y+r*.28,-.0268);add(col(p,0xd8d8d4),colM,wheel);}
    // srodek: sruby, tabliczka, piasta, kolumna
    const sc=[];for(let i=0;i<6;i++){const a=i/6*6.283+.52;sc.push(cyl(.0032,.004,Math.cos(a)*.026,-.022+Math.sin(a)*.026,-.0125,Math.PI/2,.0028,6));}add(mg(sc),alu,wheel);add(cyl(.036,.004,0,-.022,-.0108,Math.PI/2,.036,40),carbonM,wheel);add(cyl(.013,.006,0,-.022,-.0125,Math.PI/2,.012,30),alu,wheel);
    for(const k of[1,-1])add(cyl(.0062,.008,k*.113,.0735,-.019,-Math.PI/2,.005,16),alu,wheel);
    add(cyl(.032,.05,0,-.022,.034),alu,wheel);add(cyl(.026,.40,0,-.022,.24),plastic,wheel);}
  // ---- dlonie w rekawicach (szkielet z WebXR generic-hand, MIT) ----
  {const gl=await new GLTFLoader().loadAsync('assets/handR.glb');let sk;gl.scene.updateMatrixWorld(true);gl.scene.traverse(o=>{if(o.isSkinnedMesh)sk=o;});const g=sk.geometry.clone(),bones=sk.skeleton.bones,nm=bones.map(b=>b.name),pos=bones.map(b=>b.getWorldPosition(V(0,0,0)));const D=bones.map(()=>new THREE.Matrix4());const rot=(p,ax,a)=>new THREE.Matrix4().makeTranslation(p.x,p.y,p.z).multiply(new THREE.Matrix4().makeRotationAxis(ax.clone().normalize(),a)).multiply(new THREE.Matrix4().makeTranslation(-p.x,-p.y,-p.z));
    const ang={'index-finger':[0,.72,1.05,.55],'middle-finger':[0,.95,1.15,.65],'ring-finger':[0,1.02,1.15,.70],'pinky-finger':[0,1.05,1.10,.65]};
    for(const f in ang){let M=new THREE.Matrix4();['metacarpal','phalanx-proximal','phalanx-intermediate','phalanx-distal','tip'].forEach((j,i)=>{const k=nm.indexOf(f+'-'+j);if(k<0)return;if(ang[f][i])M=M.clone().multiply(rot(pos[k],V(0,0,-1),ang[f][i]));D[k]=M;});}
    {let M=new THREE.Matrix4();['metacarpal','phalanx-proximal','phalanx-distal','tip'].forEach((j,i)=>{const k=nm.indexOf('thumb-'+j);if(k<0)return;const a=[.10,.30,.45][i];if(a)M=M.clone().multiply(rot(pos[k],i?V(0,.7,-.6):V(1,0,0),a));D[k]=M;});}
    const p=g.attributes.position,n=g.attributes.normal,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,v=V(0,0,0),t=V(0,0,0),o=V(0,0,0);const rest=new Float32Array(p.count*3);
    for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);t.fromBufferAttribute(n,i).normalize();rest.set([v.x,v.y,v.z],i*3);v.addScaledVector(t,.0021);o.set(0,0,0);const no=V(0,0,0);for(let k=0;k<4;k++){const w=sw.getComponent(i,k);if(!w)continue;const M=D[si.getComponent(i,k)];o.addScaledVector(v.clone().applyMatrix4(M),w);no.addScaledVector(t.clone().transformDirection(M),w);}p.setXYZ(i,o.x,o.y,o.z);no.normalize();n.setXYZ(i,no.x,no.y,no.z);}
    const h=new THREE.BufferGeometry();h.setAttribute('position',p.clone());h.setAttribute('normal',n.clone());h.setAttribute('aRest',new THREE.BufferAttribute(rest,3));h.setIndex(g.index.clone());
    const glove=mat({color:0x3d4048,roughness:.82,envMapIntensity:1.5},/* glsl */`vec3 r=vRest; float kn=texture2D(uNoise,r.yz*26.).b; vec2 mesh=fract(r.yz*520.+vec2(0.,.5*step(.5,fract(r.y*260.)))); float ms=smoothstep(.22,.45,length(mesh-.5)); float mfd=clamp(1.3-length(fwidth(r.yz))*520.,0.,1.); float bk=smoothstep(.030,.040,r.x); diffuseColor.rgb*=.62+.45*kn+.35*(ms-.5)*bk*mfd;
       float zz=r.z+(r.y+.045)*.10; float pad=0.,sh=1.,seam=0.; float w=.0009;
       // palce: listwy z zelu na kostkach, jasny szew wzdluz kazdego palca
       for(int k=0;k<4;k++){ float c=.050-float(k)*.0215; float dz=zz-c; vec2 e=vec2((r.y+.047)/.0125,dz/.0078); float d=length(e); pad=max(pad,1.-smoothstep(.86,1.,d)); sh*=mix(1.,.45,smoothstep(.22,.0,abs(d-1.05))); sh+=.35*smoothstep(.9,.2,d)*step(e.x,.1); float on=step(r.y,-.062)*bk; seam=max(seam,(1.-smoothstep(w*.5,w*1.3,abs(abs(dz)-.0062)))*on); sh*=mix(1.,.55,(1.-smoothstep(.0012,.0045,abs(dz-.0107)))*step(r.y,-.030)*bk); }
       // panel na grzbiecie z zeberkami w ksztalt strzalek
       vec2 q=vec2(r.y-.004,r.z-.014); float hp=max(abs(q.x)-.026,abs(q.y)-.026+.22*(q.x+.026)); float pan=(1.-smoothstep(-.0006,.0006,hp))*bk; float rib=smoothstep(.25,.5,abs(fract((q.x+abs(q.y)*.55)*145.)-.5)*1.2); 
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.030,.031,.035)*(.55+1.0*rib),pan); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.087,.095)*(.8+.4*kn),pad*bk); diffuseColor.rgb*=clamp(sh,.3,1.5);
       seam=max(seam,(1.-smoothstep(w*.6,w*1.5,abs(hp-.0032)))*bk); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.022,.016),(1.-smoothstep(.0010,.0016,abs(hp-.0008)))*bk);
       float stc=step(.32,fract((r.y+r.z*.6)*330.)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.46,.44),clamp(seam,0.,1.)*mix(.6,stc*.9,mfd));
       float pal=smoothstep(.026,.018,r.x); vec2 gd=fract(r.yz*210.)-.5; float dot1=1.-smoothstep(.26,.34,length(gd)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.050,.046,.045)*(.6+.8*kn)+vec3(.045)*dot1*mfd,pal*.8);
       // mankiet: rzep i lamowka
       float cu=smoothstep(.0500,.0508,r.y)*(1.-smoothstep(.0675,.0683,r.y)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.115,.118,.125)*(.75+.5*kn),cu); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.026,.018),smoothstep(.0013,.0006,abs(r.y-.0490))+smoothstep(.0013,.0006,abs(r.y-.0693)));`,{pf:'varying vec3 vRest;',rough:'roughnessFactor=mix(roughnessFactor,.45,max(pad,pan)*bk);'});
    {const ob=glove.onBeforeCompile;glove.onBeforeCompile=s=>{ob(s);s.vertexShader=s.vertexShader.replace('varying vec3 vO;','attribute vec3 aRest; varying vec3 vRest; varying vec3 vO;').replace('vO=position;','vO=position; vRest=aRest;');};}
    const suit=mat({color:0x2a2e37,roughness:.9,envMapIntensity:1.3},/* glsl */`float an2=atan(vO.x,vO.z); float f=texture2D(uNoise,vec2(an2*.35,vO.y*2.6)).g; float f2=texture2D(uNoise,vec2(an2*.12+vO.y*1.3,vO.y*4.)).r; diffuseColor.rgb*=.40+.9*f*f2*2.; float st=smoothstep(.004,.003,abs(abs(an2-.4)-.34)*.045); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.03,.022)*(.5+f),st*.9); float cf=smoothstep(.006,.0,vO.y); `);
    for(const k of[-1,1]){const gp=new THREE.Group();let gg=h;if(k>0){gg=h.clone();const P=gg.attributes.position,Nn=gg.attributes.normal;for(let i=0;i<P.count;i++){P.setX(i,-P.getX(i));Nn.setX(i,-Nn.getX(i));}const I=gg.index.array.slice();for(let i=0;i<I.length;i+=3){const q=I[i];I[i]=I[i+1];I[i+1]=q;}gg.setIndex(new THREE.BufferAttribute(I,1));}
      // dlon: -y -> +z(do przodu), -x -> do srodka, -z -> gora
      const B=new THREE.Matrix4().makeBasis(V(k<0?-1:-1,0,0),V(0,0,-1),V(0,-1,0));const hand=keep(new THREE.Mesh(gg,glove));hand.frustumCulled=false;hand.receiveShadow=true;hand.matrixAutoUpdate=false;const off=V(k<0?-.004:.004,-.040,.014);hand.matrix.copy(B).multiply(new THREE.Matrix4().makeTranslation(-off.x,-off.y,-off.z));gp.add(hand);
      gp.position.set(k*.148,.020,-.002);gp.rotation.set(-.30,k*.42,k*-.10,'YXZ');gp.scale.setScalar(1.06);wheel.add(gp);
      // przedramie: od nadgarstka do tylu, w dol i na zewnatrz
      const wr=V(k*.038,.002,-.092);const s=[];for(let i=0;i<=14;i++){const u=i/14;s.push(new THREE.Vector2((.0325+.021*smooth(0,.55,u)+.0016*Math.sin(u*46)+.0012*Math.sin(u*23+k))*(i===0?.86:1),u*.34));}const lg=new THREE.LatheGeometry(s,28);const arm=keep(new THREE.Mesh(lg,suit));arm.frustumCulled=false;arm.receiveShadow=true;arm.position.copy(wr);arm.quaternion.setFromUnitVectors(V(0,1,0),V(k*.30,-.42,-.86).normalize());arm.scale.set(1,1,.86);gp.add(arm);}
  }
  // ---- slupki A, klatka, gorna krawedz szyby, drzwi ----
  const tube=(pts,r,seg=24)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>V(...p)),false,'catmullrom',.4),seg,r,12);
  const cage=mat({color:0x1b1c1f,roughness:.42,envMapIntensity:.9},`float gr=texture2D(uNoise,vO.zy*14.).b; diffuseColor.rgb*=.75+.5*gr;`);
  for(const k of[1,-1]){add(tube([[k*.70,1.13,-.10],[k*.74,1.10,.18],[k*.855,.94,.72],[k*.93,.80,1.18],[k*.95,.55,1.30]],.024),cage);add(tube([[k*.76,1.12,.02],[k*.815,1.07,.28],[k*.92,.93,.78],[k*.985,.79,1.25]],.040),carbonM);
    add(tube([[k*.93,.80,1.18],[k*.93,.63,.50],[k*.92,.60,-.2]],.022),cage);
    const d=[];for(let i=0;i<=16;i++){const z=1.35-i*.12;d.push([[k*.985,.80,z],[k*.95,.808,z],[k*.925,.785,z],[k*.935,.62,z],[k*.93,.30,z]]);}add(strip(k>0?d:d.map(r=>r),(i,j)=>[i,j],false),carbon);}
  add(tube([[-.78,1.085,.10],[-.4,1.135,.10],[0,1.15,.10],[.4,1.135,.10],[.78,1.085,.10]],.030),carbonM);
  {const s=[],r=[];for(const k of[1,-1]){ // blachy, sruby, tasma i klamka na drzwiach; opaska na klatce
      const T3=new THREE.Shape();T3.moveTo(0,0);T3.lineTo(.17,0);T3.lineTo(.030,.105);T3.closePath();const tg=new THREE.ExtrudeGeometry(T3,{depth:.004,bevelEnabled:true,bevelSize:.003,bevelThickness:.002,bevelSegments:2});tg.rotateY(k>0?-Math.PI/2:-Math.PI/2);tg.translate(k>0?.926:-.922,.655,.40);add(tg,plastic);for(const[z,y]of[[.415,.665],[.555,.665],[.436,.742]])s.push(cyl(.0052,.006,0,0,0,Math.PI/2,.0044,10).rotateY(Math.PI/2).translate(k*.922,y,z));
      for(let i=0;i<7;i++)s.push(cyl(.0046,.006,0,0,0,Math.PI/2,.004,10).rotateY(Math.PI/2).translate(k*.931,.772,1.02-i*.15));
      add(bx(.006,.012,1.15,k*.931,.735,.55,0,0,0,.004),plastic);
      const g=[];for(let i=0;i<4;i++)g.push(new THREE.TorusGeometry(.0415,.0022,6,22).rotateX(1.571-.9).rotateY(k*.25).translate(k*(.80+i*.032),1.082-i*.040,.22+i*.137));add(mg(g),rubber);
      for(let i=0;i<8;i++){const u=i/7;r.push(cyl(.0034,.004,0,0,0,Math.PI/2,.003,8).rotateY(k*-.9).translate(k*lerp(.775,.905,u),lerp(1.075,.925,u),lerp(.27,.755,u)));}}
    add(mg(s),alu);add(mg(r),alu);
    const strap=new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(.920,.700,.98),V(.895,.655,.90),V(.890,.640,.80),V(.900,.665,.70),V(.921,.705,.64)]),30,.0075,8);strap.translate(0,-.690,0);strap.scale(1,1.9,1);strap.translate(0,.690,0);add(col(strap,0x5a0f0a,.02),colM);}
  // podloga i sciana grodziowa: bez nich pod deska przeswitywala droga
  {const f=new THREE.BoxGeometry(2.1,.02,2.2);f.translate(0,.32,.3);const g=new THREE.BoxGeometry(2.1,.5,.02);g.translate(0,.5,.92);add(mg([f,g]),dark);}
  // ---- konsola srodkowa ----
  {const c=new THREE.Group();c.position.set(-.06,.575,.575);c.rotation.set(.62,0,0);root.add(c);add(bx(.186,.216,.030,0,0,.002,0,0,0,.014),carbon,c);add(bx(.160,.188,.010,0,0,-.016,0,0,0,.010),plastic,c);
    const KI=[11,7,8,10,12,13,14,15,1,2,9,3,5,0,6,4,12,13,10,7];for(let i=0;i<4;i++)for(let j=0;j<5;j++){const on=[[0,1,0xb0140a,1.5],[3,0,0x0a8a30,1.2],[1,3,0x0c50b0,.9],[2,1,0xc07a08,.8]].find(q=>q[0]===i&&q[1]===j);const x=(1.5-i)*.0365,y=(2-j)*.0350;add(col(bx(.029,.028,.008,x,y,-.024,0,0,0,.0045),on?on[2]:0x1c1e22,on?on[3]:0,KI[i*5+j],[x,y,.0125]),colM,c);}
    const s=[];for(const x of[-.083,.083])for(const y of[-.098,.098])s.push(...screw(x,y,-.016,.0042));add(mg(s),alu,c);}
  // rzad przelacznikow z kolorowymi oslonami po prawej od zegarow
  {const pod=new THREE.Group();pod.position.set(.045,.735,.640);pod.rotation.set(-.12,0,0);root.add(pod);
    const sh=new THREE.Shape();sh.moveTo(.085,.050);sh.bezierCurveTo(.055,.066,-.050,.060,-.092,.030);sh.bezierCurveTo(-.112,.012,-.112,-.030,-.092,-.044);sh.lineTo(.060,-.060);sh.bezierCurveTo(.085,-.058,.092,-.02,.085,.050);const g=new THREE.ExtrudeGeometry(sh,{depth:.022,bevelEnabled:true,bevelSize:.004,bevelThickness:.005,bevelSegments:3,curveSegments:14});g.translate(0,0,-.005);add(g,carbon,pod);
    const al=[],dk=[];[[.058,.026,0],[.018,.032,1],[-.024,.026,2],[-.064,.010,3],[.058,-.016,4],[.016,-.014,5],[-.028,-.020,6]].forEach(([x,y,n])=>{const t=new THREE.TorusGeometry(.0128,.0026,8,26);t.translate(x,y,-.0115);al.push(t);dk.push(cyl(.0118,.006,x,y,-.0105,Math.PI/2,.0118,20));const cc=[0x24262a,0xb01208,0x24262a,0xcfcfca,0xc08a08,0x24262a,0x0c4aa0][n];const cap=cyl(.0086,.010,x,y,-.0165,-Math.PI/2,.0078,20);add(col(cap,cc,n===1?.5:.06,[0,3,7,-1,10,14,8][n],[x,y,.0085]),colM,pod);});add(mg(al),alu,pod);add(mg(dk),dark,pod);const s=[];for(const[x,y]of[[.076,.040],[-.092,-.030],[.066,-.050],[-.090,.018]])s.push(...screw(x,y,-.0105,.0040));add(mg(s),alu,pod);}
  // deska pasazera: wneka, listwa, przelaczniki dzwigienkowe, nawiewy, bezpieczniki, uchwyt gasnicy
  {const F=(x)=>.688+.10*Math.pow(Math.abs(x)/.94,2);const al=[],dk=[],ca=[],pl=[];
    // rama wneki
    const fr=new THREE.Shape();const w=.250,h=.062;fr.absarc(w-.02,h-.02,.02,0,1.571);fr.absarc(-w+.02,h-.02,.02,1.571,3.142);fr.absarc(-w+.02,-h+.02,.02,3.142,4.712);fr.absarc(w-.02,-h+.02,.02,4.712,6.283);fr.closePath();const ho=new THREE.Path();const w2=w-.014,h2=h-.014;ho.absarc(w2-.012,h2-.012,.012,0,1.571);ho.absarc(-w2+.012,h2-.012,.012,1.571,3.142);ho.absarc(-w2+.012,-h2+.012,.012,3.142,4.712);ho.absarc(w2-.012,-h2+.012,.012,4.712,6.283);ho.closePath();fr.holes.push(ho);const fg=new THREE.ExtrudeGeometry(fr,{depth:.012,bevelEnabled:true,bevelSize:.003,bevelThickness:.004,bevelSegments:2,curveSegments:8});
    const G0=new THREE.Group();G0.position.set(-.46,.672,.688);G0.rotation.set(-.05,.115,0);root.add(G0);add(fg,plastic,G0);add(bx(.47,.096,.004,0,0,.012),dark,G0);
    for(let i=0;i<9;i++){const x=.205-i*.0515;for(const y of[.0555,-.0555])al.push(...screw(x,y,-.006,.0036));}
    // przelaczniki z oslonami
    for(let i=0;i<5;i++){const x=.190-i*.050;pl.push(bx(.036,.066,.006,x,.004,.006,0,0,0,.004));al.push(cyl(.0085,.005,x,-.004,.001,Math.PI/2,.0085,6));al.push(cyl(.0030,.026,x,(i%2?.006:-.012),-.010,Math.PI/2+(i%2?.5:-.5),.0046,10));if(i===1||i===3){const u=i===3;ca.push(col(bx(.026,.032,.014,x,u?.034:.010,u?-.010:-.014,u?.9:.25,0,0,.004),i===1?0xb01208:0xc78a06,.10));}ca.push(col(cyl(.0026,.003,x,-.024,.0015,Math.PI/2,.0026,10),[0x18c04a,0xd01a0c,0x18c04a,0xd08a10,0x18c04a][i],i===2?0:2.4));}
    // skrzynka bezpiecznikow
    pl.push(bx(.130,.074,.010,-.140,.0,.006,0,0,0,.005));for(let i=0;i<6;i++)for(let j=0;j<3;j++)ca.push(col(bx(.0135,.0150,.007,-.088-i*.0205,.021-j*.021,-.002),[0x9a1a10,0x1a4f9a,0xb98a12,0x2a7a35,0x8f9194,0xb25a10][(i*5+j*7)%6],.05));
    add(mg(pl),plastic,G0);add(mg(al),alu,G0);for(const q of ca)add(q,colM,G0);
    // okragle nawiewy z pierscieniem i zeberkami
    for(const[x,y,z,ry]of[[-.800,.690,.726,.17],[.780,.690,.722,-.17]]){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.set(-.10,ry,0);root.add(g);const t=new THREE.TorusGeometry(.036,.0052,10,36);add(t,alu,g);add(cyl(.036,.004,0,0,.012,Math.PI/2,.036,30),dark,g);const s=[];for(let k=-2;k<=2;k++){const hw=Math.sqrt(.034*.034-(k*.0125)**2);s.push(bx(hw*2,.0022,.014,0,k*.0125,.002,.45));}s.push(bx(.0024,.066,.012,0,0,.004));add(mg(s),plastic,g);add(col(cyl(.0055,.010,0,0,-.006,-Math.PI/2,.0048,14),0x1c1e22),colM,g);}
    // uchwyt gasnicy: czerwone T
    {const g=new THREE.Group();g.position.set(-.188,.722,.676);root.add(g);add(cyl(.016,.006,0,0,0,Math.PI/2,.016,24),alu,g);add(cyl(.0045,.030,0,0,-.016),alu,g);add(col(bx(.052,.014,.012,0,0,-.034,0,0,0,.005),0xb01208,.16),colM,g);}
    // wiazki przewodow w peszlu
    const loom=(pts,r)=>{const c=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)));const t=new THREE.TubeGeometry(c,90,r,9);const p=t.attributes.position;for(let i=0;i<=90;i++){const u=i/90,o=c.getPointAt(u),k=1+.10*Math.sin(i*2.6);for(let j=0;j<=9;j++){const q=i*10+j;p.setXYZ(q,o.x+(p.getX(q)-o.x)*k,o.y+(p.getY(q)-o.y)*k,o.z+(p.getZ(q)-o.z)*k);}}t.computeVertexNormals();return t;};
    add(loom([[-.20,.585,.70],[-.32,.560,.705],[-.50,.575,.72],[-.68,.560,.745],[-.88,.590,.79]],.0085),rubber);add(loom([[-.19,.565,.705],[-.34,.535,.71],[-.55,.545,.735],[-.74,.520,.77],[-.90,.545,.80]],.0062),rubber);const cl=[];for(const x of[-.26,-.42,-.60,-.78])cl.push(bx(.010,.044,.022,x,.556,F(x)+.018,0,0,0,.003));add(mg(cl),alu);
    // szew wzdluz krawedzi deski: podwojna nic
    const st=[];for(let i=0;i<150;i++){const x=.925-i*.01235;const b=Math.pow(Math.max(0,Math.cos(clamp((x-DX)/.27,-1,1)*Math.PI/2)),.55),k=Math.abs(x)/.94;const y=.765+.075*b-.035*k*k,z=.66-.045*b+.10*k*k;st.push(bx(.0066,.0016,.0018,x,y+.0125,z+.060));}add(col(mg(st),0x8c1a12,.05),colM);
    // dlugie szczeliny nawiewu pod szyba
    const sv=[],sf=[];for(const[x0,n]of[[-.40,26],[.62,16]]){for(let k=0;k<n;k++)sv.push(bx(.0045,.007,.040,x0+(k-n/2)*.0125,.8155,1.205,-.04,.32));sf.push(bx(n*.0125+.018,.004,.056,x0,.8125,1.205,-.04,0,0));}add(mg(sv),plastic);add(mg(sf),dark);}
  // tunel, dzwignia i wspornik konsoli
  {const g=[bx(.215,.20,.62,-.06,.40,.34,-.10,0,0,.03)];add(mg(g),carbonM);add(cyl(.011,.20,-.175,.545,.40,.28,.009,14),alu);add(col(new THREE.SphereGeometry(.019,18,12).translate(-.175,.643,.428),0x141517),colM);add(bx(.030,.085,.030,-.175,.600,.416,.28,0,0,.008),rubber);}

  // ---- lusterka z podgladem do tylu ----
  const mt=new THREE.MeshBasicMaterial({color:0xffffff});maskBasic(mt);const mirrors=[];mt.userData.out=true;const outer=m=>{const c=m.clone();c.onBeforeCompile=m.onBeforeCompile;c.customProgramCacheKey=m.customProgramCacheKey;c.userData.out=true;return c;},carbonO=outer(carbon),plasticO=outer(plastic);/* lusterko jest na zewnatrz: osobne materialy, bez szablonu kabiny */
  for(const k of[1]){/* tylko lewe, za bocznym oknem */const g=new THREE.Group();g.position.set(1.18,.905,.88);g.rotation.y=Math.PI+.52;g.scale.setScalar(1.45);root.add(g);const s=new THREE.Shape();const w=.105,h=.056;s.moveTo(-w,-h*.7);s.bezierCurveTo(-w,-h,-w*.8,-h,-w*.6,-h);s.lineTo(w*.6,-h*.85);s.bezierCurveTo(w,-h*.8,w,h*.2,w*.9,h*.6);s.bezierCurveTo(w*.7,h*1.05,-w*.6,h*1.05,-w*.85,h*.8);s.bezierCurveTo(-w,h*.6,-w,0,-w,-h*.7);
    const back=new THREE.ExtrudeGeometry(s,{depth:.02,bevelEnabled:true,bevelSize:.010,bevelThickness:.045,bevelSegments:6,curveSegments:14});back.translate(0,0,-.070);add(back,carbonO,g);const gs=new THREE.ShapeGeometry(s,20);const p=gs.attributes.position,uv=gs.attributes.uv;for(let i=0;i<p.count;i++){const u=(p.getX(i)/w+1)/2,v=(p.getY(i)/h+1)/2;uv.setXY(i,(.02+(1-u)*.46)*2,.12+v*.72);}gs.scale(.96,.94,1);gs.translate(0,0,.0005);const o=keep(new THREE.Mesh(gs,mt));o.frustumCulled=false;g.add(o);mirrors.push(o);add(tube([[0,-.05,-.04],[k*-.02,-.10,-.02],[k*-.06,-.16,.0]],.014),plasticO,g);}
  // ---- rysowanie wyswietlacza ----
  const c=cv.getContext('2d',{willReadFrequently:true});c.scale(DK,DK);let last=0;const F='"Bahnschrift","DIN Alternate","Roboto Condensed","Arial Narrow",Arial,sans-serif';
  const T=(t,x,y,s,col='#fff',al='left',w=600)=>{c.font=w+' '+s+'px '+F;c.fillStyle=col;c.textAlign=al;c.fillText(t,x,y);};
  function draw(d,now){if(now-last<80)return;last=now;c.fillStyle='#030507';c.fillRect(0,0,1024,400);c.textBaseline='alphabetic';
    const gr=c.createLinearGradient(0,60,0,400);gr.addColorStop(0,'#0b1a30');gr.addColorStop(1,'#05080c');
    const n=40,on=Math.round(clamp((d.rpm-2000)/6600,0,1)*n);for(let i=0;i<n;i++){c.fillStyle=i<on?(i>35?'#ff2b1c':i>28?'#ffb300':'#25d95a'):'#1b2126';c.fillRect(14+i*25,10,20,26);}
    T(d.gear,96,206,190,d.rpm>8200?'#ff4330':'#fff','center',700);T('BIEG',96,252,40,'#9fb0bd','center');T(String(Math.round(d.rpm/10)*10),96,306,44,'#fff','center');
    c.fillStyle=gr;c.fillRect(196,50,238,266);T('OSTATNIE',315,88,38,'#9fb0bd','center');T(d.last,315,132,46,'#fff','center');T('NAJLEPSZE',315,178,38,'#9fb0bd','center');T(d.best,315,222,46,'#cda0ff','center');T('OKR. '+d.lap,315,292,54,'#fff','center',700);
    c.strokeStyle='#4a5b68';c.lineWidth=3;c.strokeRect(448,50,320,266);T('POZ. '+d.pos,464,92,40,'#fff','left',700);T(d.delta,756,92,34,'#ffb13d','right');T(String(d.kmh),608,240,164,'#fff','center',700);T('km/h',608,296,40,'#9fb0bd','center');
    const bar=(x,w,l,v,col)=>{T(l,x,350,34,'#9fb0bd');c.fillStyle='#171d22';c.fillRect(x,360,w,30);c.fillStyle=col;c.fillRect(x,360,w*v,30);};bar(16,220,'HAMULEC',d.brk,'#ff3b2b');bar(254,220,'GAZ',d.thr,'#2bd45c');bar(492,276,'NITRO',d.nitro,'#2fa8ff');T('OLEJ '+d.oil+'°',900,346,36,'#dfe6ea','center');T('OPONY '+d.tr+'°',900,386,36,d.tc==='WŁ.'?'#dfe6ea':'#ffb13d','center');
    if(d.map){c.save();c.translate(898,184);const s=d.map.scale*1.75;c.strokeStyle='#d5dde3';c.lineWidth=7;c.beginPath();d.map.pts.forEach((p,i)=>{const x=-(p[0]-d.map.cx)*s,y=-(p[1]-d.map.cz)*s;i?c.lineTo(x,y):c.moveTo(x,y);});c.closePath();c.stroke();for(const q of d.map.cars){c.fillStyle=q[2]?'#ff3b2b':'#9fb0bd';c.beginPath();c.arc(-(q[0]-d.map.cx)*s,-(q[1]-d.map.cz)*s,q[2]?11:7,0,7);c.fill();}c.restore();}
    scT.needsUpdate=true;const l=Math.round(clamp((d.rpm-5600)/2700,0,1)*10);leds.forEach((m,i)=>{const o=i<l&&!(l>=10&&(now%140)<60);m.color.set(o?(i<4?0x18ff40:i<7?0xffc400:0xff1408):0x0a0b0c);if(o)m.color.multiplyScalar(3.2);});}
  // ---- sklejanie: wszystko, co sie nie rusza, laczy sie wedlug materialu (z ok. 190 do kilkunastu rysowan) ----
  {root.updateMatrixWorld(true);const L=new Map(),inv=new Map([[root,new THREE.Matrix4()],[wheel,wheel.matrixWorld.clone().invert()]]);const del=[];root.traverse(o=>{if(!o.isMesh||o.userData.keep)return;let a=o;while(a!==wheel&&a!==root)a=a.parent;const g=o.geometry;if(!g.index)g.setIndex([...Array(g.attributes.position.count).keys()]);const cl=o.material===colM;for(const k in g.attributes)if(!['position','normal',...(cl?['color','aB']:o.material.map?['uv']:[])].includes(k))g.deleteAttribute(k);g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv.get(a),o.matrixWorld));let m=L.get(a);if(!m)L.set(a,m=new Map());(m.get(o.material)||m.set(o.material,[]).get(o.material)).push(g);del.push(o);});
    for(const o of del)o.parent.remove(o);for(const[a,m]of L)for(const[mt2,gs]of m){const o=new THREE.Mesh(mergeGeometries(gs),mt2);o.frustumCulled=false;o.receiveShadow=true;a.add(o);for(const g of gs)g.dispose();}
    root.traverse(o=>{if(o.isMesh)o.renderOrder=-10;});} // kokpit rysowany pierwszy: zaslania tor, wiec karta nie liczy go pod spodem
  return {root,wheel,draw,mirrorMat:mt,cab,dispPos:disp.position.clone()};
}
function maskBasic(m){m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','#include <opaque_fragment>\ngl_FragColor.a=0.;');};m.customProgramCacheKey=()=>'mb0';return m;}
