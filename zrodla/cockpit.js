// Kokpit: deska z karbonu, wyswietlacz, kierownica GT z przyciskami, dlonie w rekawicach, lusterka, klatka
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {G,patch,canvasTex,strip,smooth,clamp,keepMask} from './core.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
export async function makeCockpit(){
  const root=new THREE.Group();const PV='varying vec3 vO; varying vec3 vON;',V0='vO=position; vON=normal;';
  const mat=(p,map='',o={})=>patch(new THREE.MeshStandardMaterial(p),{mask:0,pv:PV,v0:V0,map,...o,pf:PV+(o.pf||'')});
  // splot karbonu 2x2 z anizotropowym polyskiem nici
  const weave=(sc)=>/* glsl */`vec3 an=abs(vON); vec3 q3=vO*${sc}.; vec2 cq=an.y>.62?q3.xz:(an.x>.62?q3.zy:q3.xy); vec2 ci=floor(cq); float ck=step(1.5,mod(ci.x+ci.y,4.)); vec2 cf=fract(cq); float wv=ck>.5?cos((cf.x-.5)*3.1):cos((cf.y-.5)*3.1); float cfd=clamp(1.25-max(fwidth(cq).x,fwidth(cq).y)*1.6,0.,1.); vec3 rv=reflect(normalize(wPos-cameraPosition),normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz)); float sh=ck>.5?rv.x:rv.z; float thr=mix(.5,wv*(.55+.45*sh*(ck>.5?1.:-1.)),cfd); diffuseColor.rgb*=.35+1.5*thr;`;
  const carbon=mat({color:0x3a3c41,roughness:.27,metalness:.35,envMapIntensity:1.9,side:2},weave(260),{rough:'roughnessFactor=mix(.42,.22,thr);'});
  const carbonM=mat({color:0x2b2d31,roughness:.48,envMapIntensity:1.6,side:2},weave(210));
  const rubber=mat({color:0x161618,roughness:.7,envMapIntensity:1.3},`float gr=texture2D(uNoise,vO.xy*9.+vO.z*7.).b; diffuseColor.rgb*=.7+.6*gr;`);
  const plastic=mat({color:0x141517,roughness:.38,envMapIntensity:1.3,side:2}),alu=mat({color:0x8b8f94,roughness:.32,metalness:1}),dark=mat({color:0x050506,roughness:.9,envMapIntensity:.3,side:2});
  const suede=mat({color:0x1b1b1e,roughness:.92,envMapIntensity:1.1,side:2},`float gr=texture2D(uNoise,vO.xz*5.).b*.6+texture2D(uNoise,vO.xz*23.).a*.4; diffuseColor.rgb*=.6+.7*gr;`);
  const add=(g,m,p=root)=>{const o=new THREE.Mesh(g,m);o.frustumCulled=false;o.receiveShadow=true;p.add(o);return o;};
  const bx=(w,h,d,x,y,z,rx=0,ry=0,rz=0,r=0)=>{let g;if(r){const s=new THREE.Shape();const a=w/2-r,b=h/2-r;s.absarc(a,b,r,0,Math.PI/2);s.absarc(-a,b,r,Math.PI/2,Math.PI);s.absarc(-a,-b,r,Math.PI,1.5*Math.PI);s.absarc(a,-b,r,1.5*Math.PI,2*Math.PI);g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:r*.25,bevelThickness:r*.25,bevelSegments:2,curveSegments:5});g.translate(0,0,-d/2);}else g=new THREE.BoxGeometry(w,h,d);g.applyMatrix4(new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),V(1,1,1)));return g;};
  const cyl=(r,h,x,y,z,rx=Math.PI/2,r2=r,n=24)=>{const g=new THREE.CylinderGeometry(r2,r,h,n);g.rotateX(rx);g.translate(x,y,z);return g;};
  const mg=a=>mergeGeometries(a.map(g=>{const q=g.index?g.toNonIndexed():g;for(const k in q.attributes)if(!['position','normal','uv'].includes(k))q.deleteAttribute(k);return q;}));
  const DX=.36; // os kierowcy
  // ---- deska ----
  {const bump=x=>Math.pow(Math.max(0,Math.cos(clamp((x-DX)/.27,-1,1)*Math.PI/2)),.55);const rows=[],rows2=[];const n=72;
    for(let i=0;i<=n;i++){const x=.94-1.88*i/n;const b=bump(x),k=Math.abs(x)/.94;const lip=.765+.075*b-.035*k*k,zl=.66-.045*b+.10*k*k;const zb=1.58-.42*k*k;
      rows.push([[x,.795-.02*k,zb],[x,.805+.012*b,zb-.25],[x,.80+.032*b-.015*k,zl+.32],[x,lip+.012,zl+.10],[x,lip+.004,zl+.02],[x,lip-.008,zl],[x,lip-.022,zl+.006]]);
      const inn=b>.02?1:0;rows2.push([[x,lip-.018,zl+.006],[x,lip-.03,zl+.06*inn+.012],[x,.655,zl+.09*inn+.015],[x,.60,zl+.03],[x,.36,zl+.12]]);}
    add(strip(rows,(i,j)=>[i,j],false),carbonM);add(strip(rows2,(i,j)=>[i,j],false),carbon);
    // krawedz z kedera
    const ed=[];for(let i=0;i<=n;i++){const x=.94-1.88*i/n,b=bump(x),k=Math.abs(x)/.94;ed.push(V(x,.765+.075*b-.035*k*k-.010,.66-.045*b+.10*k*k-.001));}add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ed),120,.0052,8),rubber);
    // kratki nawiewu i sruby
    const vents=[];for(const x0 of[-.42,-.05,.76])for(let k=0;k<9;k++)vents.push(bx(.004,.006,.09,x0+(k-4)*.013,.812,1.12,-.02,.25));add(mg(vents),dark);
    const scr=[];for(let i=0;i<14;i++){const x=.88-i*.135;if(Math.abs(x-DX)<.24)continue;const k=Math.abs(x)/.94;scr.push(cyl(.0055,.006,x,.70,.688+.10*k*k-.005,Math.PI/2,.0045,12));}add(mg(scr),alu);}
  // ---- wyswietlacz ----
  const cv=document.createElement('canvas');cv.width=1024;cv.height=400;const scT=new THREE.CanvasTexture(cv);scT.colorSpace=THREE.SRGBColorSpace;scT.anisotropy=8;
  const disp=new THREE.Group();disp.position.set(DX,.779,.600);disp.rotation.set(-.20,Math.PI,0,'YXZ');root.add(disp); // patrzy na kierowce (-z)
  add(bx(.372,.152,.016,0,0,-.012,0,0,0,.012),plastic,disp);
  const sm=new THREE.MeshBasicMaterial({map:scT,color:new THREE.Color(1.25,1.25,1.25)});patch.length;const scr=new THREE.Mesh(new THREE.PlaneGeometry(.358,.140),sm);scr.position.z=.0025;scr.frustumCulled=false;disp.add(scr);maskBasic(sm);
  // diody zmiany biegow
  const leds=[];for(let i=0;i<10;i++){const m=new THREE.MeshBasicMaterial({color:0x050505});maskBasic(m);const o=new THREE.Mesh(new THREE.BoxGeometry(.017,.0055,.004),m);o.position.set((i-4.5)*.024,.0745,.0035);o.frustumCulled=false;disp.add(o);leds.push(m);}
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
    const ic=canvasTex(1024,128,(c)=>{c.fillStyle='#000';c.fillRect(0,0,1024,128);c.strokeStyle=c.fillStyle='#fff';c.lineWidth=9;c.lineCap='round';const f=[()=>{c.beginPath();c.arc(64,64,30,0,7);c.stroke();},()=>{c.beginPath();c.moveTo(64,28);c.lineTo(64,100);c.moveTo(28,64);c.lineTo(100,64);c.stroke();},()=>{c.beginPath();c.moveTo(28,64);c.lineTo(100,64);c.stroke();},()=>{c.beginPath();c.moveTo(74,20);c.lineTo(42,68);c.lineTo(84,62);c.lineTo(54,108);c.stroke();},()=>{for(let k=0;k<3;k++){c.beginPath();c.moveTo(56,40+k*24);c.lineTo(104,40+k*24);c.stroke();}c.beginPath();c.arc(50,64,30,1.57,4.71);c.fill();},()=>{c.beginPath();c.moveTo(36,88);c.lineTo(64,36);c.lineTo(92,88);c.closePath();c.stroke();},()=>{c.beginPath();c.arc(64,64,30,-2.4,2.0);c.stroke();c.beginPath();c.moveTo(64,64);c.lineTo(64,28);c.stroke();}];f.forEach((q,i)=>{c.save();c.translate(i*128,0);q();c.restore();});},{srgb:false});
    const rings=[],wells=[];for(const k of[1,-1])for(const[x,y,c,n]of B){const X=k*x;rings.push((()=>{const g=new THREE.TorusGeometry(.0088,.0016,8,24);g.translate(X,y,-.0205);return g;})());wells.push(cyl(.0085,.004,X,y,-.0195));const cc=k<0?[0x0c4aa0,0x0a6a28,0xa50f08,0x15171a,0xc08a08,0x8a8c8e,0xb01208][n-1]:c;const m=mat({color:cc,roughness:.34,emissive:new THREE.Color(cc).multiplyScalar(.12)},`vec2 bu=(vO.xy-vec2(${X.toFixed(4)},${y.toFixed(4)}))/.0068; bu.x=-bu.x; if(vON.z<-.6&&max(abs(bu.x),abs(bu.y))<1.){ float ii=texture2D(tI,vec2((${n-1}.+bu.x*.42+.5)/8.,bu.y*.42+.5)).r; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62),ii); }`,{pf:'uniform sampler2D tI;',u:{tI:{value:ic}}});const cap=new THREE.SphereGeometry(.0069,20,10,0,6.283,0,1.25);cap.rotateX(-Math.PI/2);cap.scale(1,1,.55);cap.translate(X,y,-.0205);add(cap,m,wheel);}
    add(mg(rings),alu,wheel);add(mg(wells),dark,wheel);
    // pokretla z podzialka
    const kt=canvasTex(256,256,(c)=>{c.fillStyle='#0b0b0c';c.beginPath();c.arc(128,128,128,0,7);c.fill();c.strokeStyle='#d8d8d4';for(let i=0;i<24;i++){const a=i/24*6.283;c.lineWidth=i%2?3:7;c.beginPath();c.moveTo(128+Math.cos(a)*(i%2?104:96),128+Math.sin(a)*(i%2?104:96));c.lineTo(128+Math.cos(a)*120,128+Math.sin(a)*120);c.stroke();}c.strokeStyle='#b01208';c.lineWidth=9;c.beginPath();c.arc(128,128,122,-.5,.6);c.stroke();});
    const km=mat({map:kt,roughness:.5},'',{keepMap:true});for(const[x,y,r,cc]of[[.043,-.066,.0195,0x1a1c1f],[-.043,-.066,.0195,0x1a1c1f],[0,-.082,.0125,0x7c0d07]]){const d=new THREE.CircleGeometry(r,40);d.rotateY(Math.PI);d.translate(x,y,-.0112);add(d,km,wheel);add(mg([cyl(r*.60,.013,x,y,-.017,-Math.PI/2,r*.52,20),bx(r*.16,r*1.05,.004,x,y,-.0245)]),mat({color:cc,roughness:.4}),wheel);const p=bx(r*.10,r*.45,.002,x,y+r*.28,-.0268);add(p,mat({color:0xd8d8d4,roughness:.5}),wheel);}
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
    const glove=mat({color:0x24262b,roughness:.85,envMapIntensity:1.8},/* glsl */`vec3 r=vRest; float kn=texture2D(uNoise,r.yz*26.).b; vec2 mesh=fract(r.yz*620.+vec2(0.,.5*step(.5,fract(r.y*310.)))); float ms=smoothstep(.25,.45,length(mesh-.5)); float bk=smoothstep(.034,.046,r.x); diffuseColor.rgb*=.55+.55*kn+.25*ms*bk;
       float seam=0.; float w=.0011; float zf=r.z; if(r.y>-.030){ float d1=abs(length((r.yz-vec2(.012,.012))*vec2(1.,1.25))-.034); seam=max(seam,(1.-smoothstep(w*.5,w,d1))*bk);} 
       for(int k=0;k<3;k++){ float zc=-.003+float(k)*.017+ (r.y+.03)*-.13*(float(k)-.5); float d2=abs(zf-zc); seam=max(seam,(1.-smoothstep(w*.5,w,d2))*bk*step(r.y,-.030)*step(-.072,r.y)); }
       float cuff=step(.052,r.y); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.42,.41),clamp(seam,0.,1.)*.85); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.028,.02),smoothstep(.0008,.0,abs(r.y-.050)-.0018)); float pal=smoothstep(.026,.018,r.x); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.05,.048)*(.6+.8*kn),pal*.7);`,{pf:'varying vec3 vRest;'});
    {const ob=glove.onBeforeCompile;glove.onBeforeCompile=s=>{ob(s);s.vertexShader=s.vertexShader.replace('varying vec3 vO;','attribute vec3 aRest; varying vec3 vRest; varying vec3 vO;').replace('vO=position;','vO=position; vRest=aRest;');};}
    const suit=mat({color:0x1e2128,roughness:.9,envMapIntensity:1.3},/* glsl */`float an2=atan(vO.x,vO.z); float f=texture2D(uNoise,vec2(an2*.35,vO.y*2.6)).g; float f2=texture2D(uNoise,vec2(an2*.12+vO.y*1.3,vO.y*4.)).r; diffuseColor.rgb*=.40+.9*f*f2*2.; float st=smoothstep(.004,.003,abs(abs(an2-.4)-.34)*.045); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.03,.022)*(.5+f),st*.9); float cf=smoothstep(.006,.0,vO.y); `);
    for(const k of[-1,1]){const gp=new THREE.Group();let gg=h;if(k>0){gg=h.clone();const P=gg.attributes.position,Nn=gg.attributes.normal;for(let i=0;i<P.count;i++){P.setX(i,-P.getX(i));Nn.setX(i,-Nn.getX(i));}const I=gg.index.array.slice();for(let i=0;i<I.length;i+=3){const q=I[i];I[i]=I[i+1];I[i+1]=q;}gg.setIndex(new THREE.BufferAttribute(I,1));}
      // dlon: -y -> +z(do przodu), -x -> do srodka, -z -> gora
      const B=new THREE.Matrix4().makeBasis(V(k<0?-1:-1,0,0),V(0,0,-1),V(0,-1,0));const hand=new THREE.Mesh(gg,glove);hand.frustumCulled=false;hand.receiveShadow=true;hand.matrixAutoUpdate=false;const off=V(k<0?-.004:.004,-.040,.014);hand.matrix.copy(B).multiply(new THREE.Matrix4().makeTranslation(-off.x,-off.y,-off.z));gp.add(hand);
      gp.position.set(k*.148,.020,-.002);gp.rotation.set(-.30,k*.42,k*-.10,'YXZ');gp.scale.setScalar(1.06);wheel.add(gp);
      // przedramie: od nadgarstka do tylu, w dol i na zewnatrz
      const wr=V(k*.038,.002,-.092);const s=[];for(let i=0;i<=14;i++){const u=i/14;s.push(new THREE.Vector2((.0325+.021*smooth(0,.55,u)+.0016*Math.sin(u*46)+.0012*Math.sin(u*23+k))*(i===0?.86:1),u*.34));}const lg=new THREE.LatheGeometry(s,28);const arm=new THREE.Mesh(lg,suit);arm.frustumCulled=false;arm.receiveShadow=true;arm.position.copy(wr);arm.quaternion.setFromUnitVectors(V(0,1,0),V(k*.30,-.42,-.86).normalize());arm.scale.set(1,1,.86);gp.add(arm);}
  }
  // ---- slupki A, klatka, gorna krawedz szyby, drzwi ----
  const tube=(pts,r,seg=24)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>V(...p)),false,'catmullrom',.4),seg,r,12);
  const cage=mat({color:0x17181b,roughness:.30,envMapIntensity:1.4});
  for(const k of[1,-1]){add(tube([[k*.70,1.13,-.10],[k*.74,1.10,.18],[k*.855,.94,.72],[k*.93,.80,1.18],[k*.95,.55,1.30]],.024),cage);add(tube([[k*.76,1.12,.02],[k*.815,1.07,.28],[k*.92,.93,.78],[k*.985,.79,1.25]],.040),carbonM);
    add(tube([[k*.93,.80,1.18],[k*.93,.63,.50],[k*.92,.60,-.2]],.022),cage);
    const d=[];for(let i=0;i<=16;i++){const z=1.35-i*.12;d.push([[k*.985,.80,z],[k*.95,.808,z],[k*.925,.785,z],[k*.935,.62,z],[k*.93,.30,z]]);}add(strip(k>0?d:d.map(r=>r),(i,j)=>[i,j],false),carbon);}
  add(tube([[-.78,1.085,.10],[-.4,1.135,.10],[0,1.15,.10],[.4,1.135,.10],[.78,1.085,.10]],.030),carbonM);
  // podloga i sciana grodziowa: bez nich pod deska przeswitywala droga
  {const f=new THREE.BoxGeometry(2.1,.02,2.2);f.translate(0,.32,.3);const g=new THREE.BoxGeometry(2.1,.5,.02);g.translate(0,.5,.92);add(mg([f,g]),dark);}
  // ---- konsola srodkowa ----
  {const c=new THREE.Group();c.position.set(-.06,.575,.575);c.rotation.set(.62,0,0);root.add(c);add(bx(.17,.20,.03,0,0,0,0,0,0,.012),carbon,c);const keys=[];const kc=[];for(let i=0;i<4;i++)for(let j=0;j<5;j++){const o=new THREE.Group();const col=[[0,1,0x9c0f08,.9],[3,0,0x0a7a2c,.9],[1,3,0x0c4aa0,.5]].find(q=>q[0]===i&&q[1]===j);const m=mat({color:col?col[2]:0x17191c,roughness:.45,emissive:new THREE.Color(col?col[2]:0x0).multiplyScalar(col?col[3]*2.2:0)});add(bx(.027,.026,.008,(1.5-i)*.034,(2-j)*.033,-.021,0,0,0,.004),m,c);const w=bx(.010,.0018,.001,(1.5-i)*.034,(2-j)*.033+((i+j)%3-1)*.004,-.0278);kc.push(w);}add(mg(kc),mat({color:0xa8a8a4,roughness:.6}),c);
    const sw=[];for(let i=0;i<5;i++){sw.push(cyl(.008,.006,.10-i*.0+.0,.70-i*0,0,0));}
    for(let i=0;i<4;i++){const x=.085-i*.052,y=.712;add(cyl(.0085,.006,x,y,.672),alu);add(cyl(.0028,.022,x,y+.002,.660,Math.PI/2+.35,.0042,10),alu);}
    for(let i=0;i<3;i++){const x=.66+i*.052;add(cyl(.0085,.006,x,.700,.705+.02*i),alu);add(cyl(.0060,.012,x,.700,.698+.02*i),mat({color:[0xb01208,0xc08a08,0x0a6a28][i],roughness:.35}));}}
  // ---- lusterka z podgladem do tylu ----
  const mt=new THREE.MeshBasicMaterial({color:0xffffff});maskBasic(mt);const mirrors=[];
  for(const k of[1,-1]){const g=new THREE.Group();g.position.set(k>0?1.10:-.86,k>0?.915:.900,k>0?1.02:1.32);g.rotation.y=Math.PI+(k>0?.40:-.58);g.scale.setScalar(1.45);root.add(g);const s=new THREE.Shape();const w=.105,h=.056;s.moveTo(-w,-h*.7);s.bezierCurveTo(-w,-h,-w*.8,-h,-w*.6,-h);s.lineTo(w*.6,-h*.85);s.bezierCurveTo(w,-h*.8,w,h*.2,w*.9,h*.6);s.bezierCurveTo(w*.7,h*1.05,-w*.6,h*1.05,-w*.85,h*.8);s.bezierCurveTo(-w,h*.6,-w,0,-w,-h*.7);
    const back=new THREE.ExtrudeGeometry(s,{depth:.02,bevelEnabled:true,bevelSize:.010,bevelThickness:.045,bevelSegments:6,curveSegments:14});back.translate(0,0,-.070);add(back,carbon,g);const gs=new THREE.ShapeGeometry(s,20);const p=gs.attributes.position,uv=gs.attributes.uv;for(let i=0;i<p.count;i++){const u=(p.getX(i)/w+1)/2,v=(p.getY(i)/h+1)/2;uv.setXY(i,k>0?.52+(1-u)*.46:.02+(1-u)*.46,.12+v*.72);}gs.scale(.96,.94,1);gs.translate(0,0,.0005);const o=new THREE.Mesh(gs,mt);o.frustumCulled=false;g.add(o);mirrors.push(o);add(tube([[0,-.05,-.04],[k*-.02,-.10,-.02],[k*-.06,-.16,.0]],.014),plastic,g);}
  // wycieraczka
  add(tube([[.10,.812,1.52],[-.10,.835,1.36],[-.34,.842,1.30],[-.50,.838,1.33]],.0065),plastic);add(tube([[.02,.822,1.42],[-.2,.842,1.325],[-.52,.840,1.315]],.0035),dark);
  // ---- rysowanie wyswietlacza ----
  const c=cv.getContext('2d');let last=0;const F='"Bahnschrift","DIN Alternate","Roboto Condensed","Arial Narrow",Arial,sans-serif';
  const T=(t,x,y,s,col='#fff',al='left',w=600)=>{c.font=w+' '+s+'px '+F;c.fillStyle=col;c.textAlign=al;c.fillText(t,x,y);};
  function draw(d,now){if(now-last<66)return;last=now;c.fillStyle='#030507';c.fillRect(0,0,1024,400);c.textBaseline='alphabetic';
    const gr=c.createLinearGradient(0,60,0,400);gr.addColorStop(0,'#0b1a30');gr.addColorStop(1,'#05080c');
    const n=40,on=Math.round(clamp((d.rpm-2000)/6600,0,1)*n);for(let i=0;i<n;i++){c.fillStyle=i<on?(i>35?'#ff2b1c':i>28?'#ffb300':'#25d95a'):'#1b2126';c.fillRect(14+i*25,10,20,26);}
    T(d.gear,96,206,190,d.rpm>8200?'#ff4330':'#fff','center',700);T('BIEG',96,252,40,'#9fb0bd','center');T(String(Math.round(d.rpm/10)*10),96,306,44,'#fff','center');
    c.fillStyle=gr;c.fillRect(196,50,238,266);T('OSTATNIE',315,88,38,'#9fb0bd','center');T(d.last,315,132,46,'#fff','center');T('NAJLEPSZE',315,178,38,'#9fb0bd','center');T(d.best,315,222,46,'#cda0ff','center');T('OKR. '+d.lap,315,292,54,'#fff','center',700);
    c.strokeStyle='#4a5b68';c.lineWidth=3;c.strokeRect(448,50,320,266);T('POZ. '+d.pos,464,92,40,'#fff','left',700);T(d.delta,756,92,34,'#ffb13d','right');T(String(d.kmh),608,240,164,'#fff','center',700);T('km/h',608,296,40,'#9fb0bd','center');
    const bar=(x,w,l,v,col)=>{T(l,x,350,34,'#9fb0bd');c.fillStyle='#171d22';c.fillRect(x,360,w,30);c.fillStyle=col;c.fillRect(x,360,w*v,30);};bar(16,220,'HAMULEC',d.brk,'#ff3b2b');bar(254,220,'GAZ',d.thr,'#2bd45c');bar(492,276,'NITRO',d.nitro,'#2fa8ff');T('OLEJ '+d.oil+'°',900,346,36,'#dfe6ea','center');T('OPONY '+d.tr+'°',900,386,36,d.tc==='WŁ.'?'#dfe6ea':'#ffb13d','center');
    if(d.map){c.save();c.translate(898,184);const s=d.map.scale*1.75;c.strokeStyle='#d5dde3';c.lineWidth=7;c.beginPath();d.map.pts.forEach((p,i)=>{const x=-(p[0]-d.map.cx)*s,y=-(p[1]-d.map.cz)*s;i?c.lineTo(x,y):c.moveTo(x,y);});c.closePath();c.stroke();for(const q of d.map.cars){c.fillStyle=q[2]?'#ff3b2b':'#9fb0bd';c.beginPath();c.arc(-(q[0]-d.map.cx)*s,-(q[1]-d.map.cz)*s,q[2]?11:7,0,7);c.fill();}c.restore();}
    scT.needsUpdate=true;const l=Math.round(clamp((d.rpm-5600)/2700,0,1)*10);leds.forEach((m,i)=>{const o=i<l&&!(l>=10&&(now%140)<60);m.color.set(o?(i<4?0x18ff40:i<7?0xffc400:0xff1408):0x0a0b0c);if(o)m.color.multiplyScalar(3.2);});}
  return {root,wheel,draw,mirrorMat:mt};
}
function maskBasic(m){m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','#include <opaque_fragment>\ngl_FragColor.a=0.;');};m.customProgramCacheKey=()=>'mb0';return m;}
